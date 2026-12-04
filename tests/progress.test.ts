import { describe, it, expect, beforeEach } from 'vitest';
import { levels } from '../levels';
import { addScore, createWorld, createStats, livesCap, step, mulberry32 } from '../engine';
import type { World, EngineEvent } from '../engine';
import { BOSS_2_HP, BOSS_INITIAL_HP, DIFFICULTY, ENEMY_SPEED, FINAL_BOSS_HP_SHARE, HIGHSCORE_KEY, INITIAL_LIVES } from '../constants';
import { readFileSync } from 'node:fs';
import { PROGRESS_KEY, clearRun, endRun, loadProgress, noteLevelReached, parseProgress, parseStats, saveRun, levelCount, type SavedRun } from '../services/progress';
import { addHighscore, getHighscores } from '../services/highscoreService';
import { defaultSettings, parseSettings } from '../services/settings';
import * as storage from '../services/storage';

// the tests run without a browser: a plain in-memory localStorage
const memory = new Map<string, string>();
(globalThis as unknown as { localStorage: Storage }).localStorage = {
  getItem: (k: string) => memory.get(k) ?? null,
  setItem: (k: string, v: string) => void memory.set(k, v),
  removeItem: (k: string) => void memory.delete(k),
} as Storage;

const N = levels.length;
const bossLevel = (type: string) => levels.findIndex(l => l.boss?.type === type);
const drain = (w: World): EngineEvent[] => w.events.splice(0, w.events.length);

const sample = (over: Partial<SavedRun> = {}): SavedRun => ({
  levelIndex: 4,
  score: 12345,
  lives: 2,
  loopCount: 2,
  difficulty: 'hard',
  stats: { ...createStats(), collected: 33, doubleKos: 2, bossesDefeated: ['frog'], clears: { 0: { hits: 1, livesLost: 0, livesLostSoFar: 0, timeLeft: null } } },
  ...over,
});

describe('difficulty', () => {
  it('gives the extra life from points up to the lives she starts with at that difficulty, never past them', () => {
    // Simone's choice (4 December 2026): the cap follows the difficulty (it was 3 for all)
    for (const d of ['easy', 'normal', 'hard'] as const) {
      const start = DIFFICULTY[d].lives;
      const below = createWorld({ difficulty: d, lives: start - 1, rng: mulberry32(1) });
      expect(livesCap(below)).toBe(start);
      addScore(below, below.nextExtraLifeScore);
      expect(below.lives, `${d}: one back`).toBe(start);
      const full = createWorld({ difficulty: d, rng: mulberry32(1) });
      addScore(full, full.nextExtraLifeScore);
      expect(full.lives, `${d}: not past the start`).toBe(start);
    }
    // the threshold moves on in any case: no life is kept back for later
    const w = createWorld({ difficulty: 'easy', rng: mulberry32(1) });
    const first = w.nextExtraLifeScore;
    addScore(w, first);
    expect(w.nextExtraLifeScore).toBe(first * 2);
  });

  it('sets the lives she starts with, the speed of the enemies and the life of the bosses', () => {
    const lives = (d: 'easy' | 'normal' | 'hard') => createWorld({ difficulty: d, rng: mulberry32(1) }).lives;
    expect(lives('easy')).toBe(DIFFICULTY.easy.lives);
    expect(lives('normal')).toBe(INITIAL_LIVES);
    expect(lives('hard')).toBe(DIFFICULTY.hard.lives);
    expect(DIFFICULTY.easy.lives).toBeGreaterThan(INITIAL_LIVES);
    expect(DIFFICULTY.hard.lives).toBeLessThan(INITIAL_LIVES);

    const speed = (d: 'easy' | 'normal' | 'hard') => createWorld({ difficulty: d, rng: mulberry32(1) }).enemies.find(e => e.type === 'base')!.vx;
    expect(speed('normal')).toBeCloseTo(ENEMY_SPEED, 6);
    expect(speed('easy')).toBeCloseTo(ENEMY_SPEED * 0.8, 6);
    expect(speed('hard')).toBeCloseTo(ENEMY_SPEED * 1.2, 6);
  });

  it('scales the life of the bosses, and the bar with it, in their own levels and in the final stage', () => {
    const frog = bossLevel('frog');
    const hp = (d: 'easy' | 'normal' | 'hard', level: number) => createWorld({ levelIndex: level, difficulty: d, rng: mulberry32(1) }).bosses.map(b => [b.hp, b.maxHp]);
    expect(hp('normal', frog)).toEqual([[BOSS_INITIAL_HP, BOSS_INITIAL_HP]]);
    expect(hp('easy', frog)).toEqual([[Math.round(BOSS_INITIAL_HP * 0.75), Math.round(BOSS_INITIAL_HP * 0.75)]]);
    expect(hp('hard', frog)).toEqual([[Math.round(BOSS_INITIAL_HP * 1.25), Math.round(BOSS_INITIAL_HP * 1.25)]]);
    const last = N - 1;
    const normal = hp('normal', last).map(([h]) => h);
    expect(normal).toEqual([BOSS_INITIAL_HP, BOSS_2_HP, 54].map(full => Math.ceil(full * FINAL_BOSS_HP_SHARE)));
    expect(hp('hard', last).every(([h], i) => h > normal[i])).toBe(true);
    expect(hp('easy', last).every(([h], i) => h < normal[i])).toBe(true);
  });

  it('lends lives for the endurance boss from the life it really has', () => {
    const chicken = bossLevel('chickenEye');
    const w = createWorld({ levelIndex: chicken, difficulty: 'hard', rng: mulberry32(1) });
    expect(w.lives).toBe(Math.max(DIFFICULTY.hard.lives, Math.ceil(w.bosses[0].maxHp / 2)));
    expect(w.livesBeforeBoss).toBe(DIFFICULTY.hard.lives);
  });

  it('keeps the LOOP speed-up on top of the difficulty', () => {
    const w = createWorld({ loopCount: 3, difficulty: 'hard', rng: mulberry32(1) });
    expect(w.difficultyMultiplier).toBeCloseTo(1.4 * 1.2, 6);
  });

  it('is normal unless the game says otherwise, and is remembered in the settings', () => {
    expect(createWorld({ rng: mulberry32(1) }).difficulty).toBe('normal');
    expect(defaultSettings().difficulty).toBe('normal');
    expect(parseSettings('{"difficulty":"hard"}').difficulty).toBe('hard');
    expect(parseSettings('{"difficulty":"impossible"}').difficulty).toBe('normal');
  });

  it('is written next to a score in the leaderboard (normal is not marked)', () => {
    memory.clear();
    addHighscore('ZZZ', 999999, 'hard');
    addHighscore('YYY', 888888);
    const top = getHighscores();
    expect(top[0]).toMatchObject({ name: 'ZZZ', difficulty: 'hard' });
    expect(top[1]).toMatchObject({ name: 'YYY', difficulty: 'normal' });
  });

  it('a damaged leaderboard shows only the good entries, five of them, never garbage', () => {
    memory.clear();
    storage.setItem(
      HIGHSCORE_KEY,
      JSON.stringify([
        { name: 'abc', score: 500.7, difficulty: 'hard' },
        { name: 'NOPE', score: 900, difficulty: 'impossible' },
        { name: 42, score: 1000 },
        { name: 'NEG', score: -5 },
        { name: 'NAN', score: 'many' },
        null,
        'text',
        { name: '   ', score: 10 },
      ])
    );
    const top = getHighscores();
    expect(top).toHaveLength(5);
    expect(top[0]).toEqual({ name: 'NOP', score: 900 });
    expect(top[1]).toEqual({ name: 'ABC', score: 500, difficulty: 'hard' });
    expect(top.slice(2)).toEqual([{ name: 'AAA', score: 0 }, { name: 'AAA', score: 0 }, { name: 'AAA', score: 0 }]);
    storage.setItem(HIGHSCORE_KEY, '{"not":"a list"}');
    expect(getHighscores()).toHaveLength(5);
  });
});

describe('practice', () => {
  it('earns no trophies (the run is tainted) and says so', () => {
    const w = createWorld({ practice: true, levelIndex: 3, rng: mulberry32(1) });
    expect(w.practice).toBe(true);
    expect(w.stats.tainted).toBe(true);
    expect(createWorld({ rng: mulberry32(1) }).stats.tainted).toBe(false);
  });

  it('starts at the level asked', () => {
    const w = createWorld({ levelIndex: 6, rng: mulberry32(1) });
    expect(w.currentLevelIndex).toBe(6);
  });
});

describe('the level event', () => {
  it('tells the host every level that starts, with its index', () => {
    const w = createWorld({ levelIndex: 2, rng: mulberry32(1) });
    expect(drain(w).filter(e => e.type === 'level')).toEqual([{ type: 'level', index: 2 }]);
    step(w);
    expect(drain(w).filter(e => e.type === 'level')).toEqual([]);
  });
});

describe('the saved progress', () => {
  beforeEach(() => memory.clear());

  it('is empty when nothing was saved or what was saved is garbage', () => {
    expect(parseProgress(null, N)).toEqual({ highestLevel: 0, run: null });
    expect(parseProgress('nonsense', N)).toEqual({ highestLevel: 0, run: null });
    expect(parseProgress('{"highestLevel":"x","run":5}', N)).toEqual({ highestLevel: 0, run: null });
  });

  it('keeps a good save and brings bad numbers back in range', () => {
    const p = parseProgress(JSON.stringify({ highestLevel: 99, run: { levelIndex: 3, score: -5, lives: 0, loopCount: 0, difficulty: 'wow', stats: 7 } }), N);
    expect(p.highestLevel).toBe(N - 1);
    expect(p.run).toMatchObject({ levelIndex: 3, score: 0, lives: 1, loopCount: 1, difficulty: 'normal' });
    expect(p.run!.stats).toEqual(createStats());
  });

  it('puts the furthest level at least as far as the saved run', () => {
    const p = parseProgress(JSON.stringify({ highestLevel: 1, run: { levelIndex: 6, score: 1, lives: 3, loopCount: 1, difficulty: 'normal' } }), N);
    expect(p.highestLevel).toBe(6);
  });

  it('writes the stats of a run and reads them back whole', () => {
    const stats = sample().stats;
    expect(parseStats(JSON.parse(JSON.stringify(stats)))).toEqual(stats);
    expect(parseStats({ collected: 'many', clears: { x: {}, '-3': {}, '2': { hits: 1 } }, bossesDefeated: ['frog', 'dragon'] }).clears).toEqual({ 2: { hits: 1, livesLost: 0, livesLostSoFar: 0, timeLeft: null } });
    expect(parseStats({ bossesDefeated: ['frog', 'dragon'] }).bossesDefeated).toEqual(['frog']);
  });

  it('saves a run, reads it back with its stats, and the furthest level follows it', () => {
    saveRun(sample());
    const p = loadProgress();
    expect(p.run).toEqual(sample());
    expect(p.highestLevel).toBe(4);
    saveRun(sample({ levelIndex: 2 }));
    expect(loadProgress().highestLevel).toBe(4); // never goes back
  });

  it('clears the run (a game over) and keeps the furthest level', () => {
    saveRun(sample());
    clearRun();
    expect(loadProgress()).toEqual({ highestLevel: 4, run: null });
  });

  it('a practice game that ends leaves the saved game alone; a real one clears it', () => {
    saveRun(sample());
    endRun(true);
    expect(loadProgress().run).toEqual(sample());
    endRun(false);
    expect(loadProgress()).toEqual({ highestLevel: 4, run: null });
    // a game over ends the game through it; "try again" after a practice game is that practice again
    const screen = readFileSync('GameScreen.tsx', 'utf8');
    expect(screen.match(/endRun\(w\.practice\)/g)).toHaveLength(1);
    expect(screen).not.toMatch(/clearRun\(/);
    const app = readFileSync('App.tsx', 'utf8');
    expect(app).toContain('onRestart={run.practice ? () => handlePlayLevel(run.levelIndex) : startFresh}');
    // a finished LOOP is saved as the start of the next one (never in practice), and banking the score ends it
    expect(screen).toMatch(/case 'completed':[\s\S]*?if \(!w\.practice\) \{\s*saveRun\(\{\s*levelIndex: 0,[\s\S]*?loopCount: w\.loopCount \+ 1/);
    expect(app).toMatch(/handleBankScore = useCallback\(\(\) => \{\s*endRun\(run\.practice\);/);
  });

  it('notes a level reached in a real game, and only goes forward', () => {
    noteLevelReached(5);
    expect(loadProgress().highestLevel).toBe(5);
    noteLevelReached(2);
    expect(loadProgress().highestLevel).toBe(5);
    noteLevelReached(999);
    expect(loadProgress().highestLevel).toBe(N - 1);
    expect(storage.getItem(PROGRESS_KEY)).not.toBeNull();
    expect(levelCount()).toBe(N);
  });

  it('continues a run: the world takes the lives, the loop, the difficulty and the stats it was saved with', () => {
    const saved = sample({ levelIndex: bossLevel('frog') });
    const w = createWorld({ levelIndex: saved.levelIndex, score: saved.score, lives: saved.lives, loopCount: saved.loopCount, difficulty: saved.difficulty, stats: saved.stats, rng: mulberry32(1) });
    expect(w.currentLevelIndex).toBe(saved.levelIndex);
    expect(w.score).toBe(12345);
    expect(w.lives).toBe(2);
    expect(w.loopCount).toBe(2);
    expect(w.difficulty).toBe('hard');
    expect(w.stats.collected).toBe(33);
    expect(w.stats.bossesDefeated).toEqual(['frog']);
    expect(w.stats.levelHits).toBe(0); // the level counters start again with the level
  });
});
