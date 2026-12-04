import { Difficulty, HighscoreEntry } from '../types';
import { HIGHSCORE_KEY } from '../constants';
import * as storage from './storage';
import { LAST_INITIALS_KEY } from './tournament';

const MAX_SCORES = 5;

const createDefaultScores = (): HighscoreEntry[] => {
    return Array(MAX_SCORES).fill(null).map(() => ({
        name: 'AAA',
        score: 0,
    }));
};

/**
 * One saved entry, checked: initials (up to 3 characters), a whole score that is not negative, and a known difficulty
 * or none. Anything else (a save edited by hand, written by an old version, damaged) is left out, never shown.
 */
function parseEntry(raw: unknown): HighscoreEntry | null {
  if (!raw || typeof raw !== 'object') return null;
  const r = raw as Record<string, unknown>;
  if (typeof r.name !== 'string' || typeof r.score !== 'number' || !Number.isFinite(r.score) || r.score < 0) return null;
  const name = r.name.trim().slice(0, 3).toUpperCase();
  if (!name) return null;
  const entry: HighscoreEntry = { name, score: Math.floor(r.score) };
  if (r.difficulty === 'easy' || r.difficulty === 'normal' || r.difficulty === 'hard') entry.difficulty = r.difficulty;
  return entry;
}

export function getHighscores(): HighscoreEntry[] {
  try {
    const scoresJSON = storage.getItem(HIGHSCORE_KEY);
    if (!scoresJSON) return createDefaultScores();

    const scores: unknown = JSON.parse(scoresJSON);
    const valid = Array.isArray(scores)
      ? scores.map(parseEntry).filter((e): e is HighscoreEntry => e !== null)
      : [];
    if (valid.length === 0) return createDefaultScores();
    const sorted = valid.sort((a, b) => b.score - a.score).slice(0, MAX_SCORES);
    while (sorted.length < MAX_SCORES) sorted.push({ name: 'AAA', score: 0 });
    return sorted;

  } catch (error) {
    console.error("Failed to retrieve highscores:", error);
    return createDefaultScores();
  }
}

function saveHighscores(scores: HighscoreEntry[]): void {
  try {
    const sortedScores = scores
      .sort((a, b) => b.score - a.score)
      .slice(0, MAX_SCORES);

    // Pad the array to always have MAX_SCORES entries
    while (sortedScores.length < MAX_SCORES) {
        sortedScores.push({ name: 'AAA', score: 0 });
    }

    storage.setItem(HIGHSCORE_KEY, JSON.stringify(sortedScores));
  } catch (error) {
    console.error("Failed to save highscores:", error);
  }
}

export function addHighscore(name: string, score: number, difficulty: Difficulty = 'normal'): void {
  const scores = getHighscores();
  // Filter out the default placeholder entries before adding the new score.
  // A score of 0 is valid, but not from the default 'AAA'.
  const currentRealScores = scores.filter(s => !(s.name === 'AAA' && s.score === 0));

  currentRealScores.push({ name, score, difficulty });
  saveHighscores(currentRealScores);
  // remembered so the tournament can propose the same initials (services/tournament.ts)
  storage.setItem(LAST_INITIALS_KEY, name);
}

export function isHighscore(score: number): boolean {
  if (score <= 0) return false;
  
  const scores = getHighscores();
  if (scores.length < MAX_SCORES) {
    return true;
  }
  
  const lowestHighscore = scores[scores.length - 1]?.score || 0;
  return score > lowestHighscore;
}