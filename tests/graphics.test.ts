import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PALETTES } from '../renderer/palette';
import { EnemySprite } from '../services/assetService';
import GameoverScreen from '../components/GameoverScreen';
import { FrogDefs, FrogLegShape, FrogArmShape } from '../components/bosses/FrogArt';
import { ChickenEyeBossArt, EYE_REST } from '../components/bosses/ChickenEyeArt';
import { setLanguage } from '../services/i18n';
import { it as itTexts } from '../locales/it';
import { en as enTexts } from '../locales/en';

// The fixes of the graphics review of 4 December 2026 (docs/REVISIONE_GRAFICA_2026-12-04.md).

/** WCAG contrast ratio between two #rrggbb colours: 1 = the same brightness, 21 = black on white. */
function contrast(a: string, b: string): number {
  const lum = (hex: string) => {
    const [r, g, bl] = [1, 3, 5]
      .map(i => parseInt(hex.slice(i, i + 2), 16) / 255)
      .map(v => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * bl;
  };
  const [x, y] = [lum(a), lum(b)];
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

describe('graphics review of 4 December 2026', () => {
  it('C1: a quality drop the renderer makes by itself is not saved', () => {
    const screen = readFileSync('GameScreen.tsx', 'utf8');
    expect(screen).toMatch(/onQualityChange: q => qualityDroppedByItself\(q\)/);
    const body = screen.match(/const qualityDroppedByItself = [\s\S]*?\n {2}\};/)?.[0] ?? '';
    expect(body).not.toBe('');
    expect(body).not.toMatch(/updateSettings/);
  });

  it('A1: in every world the top of the platforms is clearly lighter than the sky behind', () => {
    for (const [theme, p] of Object.entries(PALETTES)) {
      expect(contrast(p.platformTop, p.skyBot), `${theme}: platform top against the bottom of the sky`).toBeGreaterThanOrEqual(2);
      expect(contrast(p.platformTop, p.skyMid), `${theme}: platform top against the middle of the sky`).toBeGreaterThanOrEqual(2);
    }
  });

  it("A2: no outline around Debh, by Simone's choice (tried at 4 px and 2 px, Simone prefers her without)", () => {
    const renderer = readFileSync('renderer/GameRenderer.ts', 'utf8');
    expect(renderer).not.toMatch(/OutlineFilter/);
  });

  it('A5: the gear on the shelves of the vault is darker and greyer than the real items', () => {
    const vault = readFileSync('renderer/vaultArt.ts', 'utf8');
    expect(vault).toMatch(/saturate\(45%\)/);
    expect(vault).toMatch(/rgba\(10,6,34,0\.68\)/);
  });

  it('B5: a captured Bomby turns purple all over, cap, stripes and treads included', () => {
    const bomby = (state: string) => renderToStaticMarkup(React.createElement(EnemySprite, { type: 'bomber', state }));
    const treads = (svg: string) => svg.match(/id="[^"]*-tread"[\s\S]*?<\/linearGradient>/)?.[0] ?? '';
    const active = bomby('active');
    const captured = bomby('captured');
    // the orange cap and the yellow stripes of the active Bomby
    for (const colour of ['#e65100', '#ffb300']) {
      expect(active, colour).toContain(colour);
      expect(captured, colour).not.toContain(colour);
    }
    expect(captured).toContain('#b04dff');
    // the treads go from grey to purple (the silver wheel hubs stay silver in both)
    expect(treads(active)).toContain('#546e7a');
    expect(treads(captured)).not.toContain('#546e7a');
    expect(treads(captured)).toContain('#8c6bd6');
  });

  it('B7: with a single boss the level name is written once, over the boss bar, not also at the top left', () => {
    const hud = readFileSync('components/Hud.tsx', 'utf8');
    expect(hud).toMatch(/\{bosses\.length !== 1 && \(\s*<p[\s\S]*?\{levelName\}\s*<\/p>\s*\)\}/);
    expect(hud).toMatch(/\{many \? BOSS_NAME\[boss\.type\] : levelName\}/);
  });
  it('B1: one subtitle everywhere, "Vector HD Edition", and the same line about the YouTube channel', () => {
    for (const texts of [itTexts, enTexts] as Record<string, string>[]) {
      expect(texts['title.chip']).toContain('VECTOR HD EDITION');
      expect(texts['title.chip'].startsWith(texts['intro.chip'])).toBe(true);
    }
    expect(readFileSync('components/PixelArcadeIntro.tsx', 'utf8')).toContain('VECTOR HD EDITION');
    expect(readFileSync('index.html', 'utf8')).toContain('Vector HD Edition');
    for (const file of ['locales/it.ts', 'locales/en.ts', 'index.html', 'components/PixelArcadeIntro.tsx']) {
      expect(readFileSync(file, 'utf8'), file).not.toMatch(/arcade edition|hd vector edition/i);
    }
  });

  it('B2: the menu has the landscape of the "press a key" screen, darker and still', () => {
    expect(readFileSync('components/PixelArcadeIntro.tsx', 'utf8')).toMatch(/<SynthBackdrop \/>/);
    expect(readFileSync('components/StartScreen.tsx', 'utf8')).toMatch(/<SynthBackdrop still dim=\{0\.\d+\} \/>/);
  });

  it('B4: the frog has full, shaded arms and legs and the closed eye of the hen has light and shadow', () => {
    for (const limb of [FrogLegShape, FrogArmShape]) {
      const svg = renderToStaticMarkup(React.createElement('svg', null, React.createElement(FrogDefs), React.createElement(limb)));
      expect(svg).toContain('url(#fg-round)');
      expect(svg).toContain('<ellipse');
    }
    const closed = renderToStaticMarkup(React.createElement(ChickenEyeBossArt, { pose: { ...EYE_REST, blink: true } }));
    expect(closed).toContain('url(#ce-lid)');
    expect(closed).not.toContain('fill="#d9a066"');
  });

  it('B8: the game over screen shows the score and the level reached', () => {
    setLanguage('it');
    const html = renderToStaticMarkup(React.createElement(GameoverScreen, { score: 12450, level: 6, loop: 1, onRestart: () => {}, onTitle: () => {} }));
    expect(html).toContain('00012450');
    expect(html).toContain('LIVELLO 6 DI 14');
    const later = renderToStaticMarkup(React.createElement(GameoverScreen, { score: 1, level: 3, loop: 2, onRestart: () => {}, onTitle: () => {} }));
    expect(later).toContain('LOOP 2');
  });

  it('B9: the floor of the labyrinth is a large tile with a faint circuit board on it', () => {
    const renderer = readFileSync('renderer/GameRenderer.ts', 'utf8');
    const floor = renderer.match(/function makeFloorTexture\(\)[\s\S]*?\n\}/)?.[0] ?? '';
    expect(floor).toMatch(/const size = 512;/);
    expect(floor).toMatch(/traces/);
    // faint: no stroke or fill of the pattern above a fifth of opacity
    const alphas = Array.from(floor.matchAll(/rgba\(\d+, \d+, \d+, (0\.\d+)\)/g)).map(m => Number(m[1]));
    expect(alphas.length).toBeGreaterThan(3);
    for (const a of alphas) expect(a).toBeLessThanOrEqual(0.2);
  });

  it('B10: the refinery does not follow a fixed beat, and the far islands are paler than the platforms', () => {
    const art = readFileSync('renderer/worldArt.ts', 'utf8');
    const refinery = art.match(/function industrialFar[\s\S]*?\n\}/)?.[0] ?? '';
    expect(refinery).not.toMatch(/i % 3/);
    expect(refinery).toMatch(/kinds\[i\]/);
    const islands = art.match(/function etherealFar[\s\S]*?\n\}/)?.[0] ?? '';
    expect(islands).toMatch(/hexA\(p\.neon, 0\.2\)/);
    expect(islands).toMatch(/size = range\(rng, 0\.5, 1\)/);
  });

  it("the red bosses' world has lighter platforms than before (decided by Simone)", () => {
    expect(contrast(PALETTES.boss.platformTop, PALETTES.boss.skyBot)).toBeGreaterThanOrEqual(3);
  });

  it('A4: no text of the game screens is smaller than 16 points, and the options are at 24', () => {
    const screens = [
      'components/Hud.tsx', 'components/StartScreen.tsx', 'components/PixelArcadeIntro.tsx', 'components/CreditLine.tsx',
      'components/OptionsScreen.tsx', 'components/HowToPlayScreen.tsx', 'components/CreditsScreen.tsx',
      'components/LevelSelectScreen.tsx', 'components/TrophyScreen.tsx', 'components/HighscoreScreen.tsx',
      'components/AiNotice.tsx', 'components/TrophyToast.tsx', 'components/GameoverScreen.tsx',
      'components/TournamentBanner.tsx', 'components/UpdateBanner.tsx',
    ];
    for (const file of screens) expect(readFileSync(file, 'utf8'), file).not.toMatch(/text-(xs|sm)|text-\[(\d|1[0-5])px\]/);
    const options = readFileSync('components/OptionsScreen.tsx', 'utf8');
    expect(options).toMatch(/w-\[700px\] whitespace-nowrap text-2xl/);
    expect(options).not.toMatch(/text-lg font-black/);
  });

  it('C3: the dev page of the screens loads the fonts of the game', () => {
    const sheet = readFileSync('services/uiSheet.tsx', 'utf8');
    expect(sheet).toContain("import '@fontsource-variable/orbitron';");
    expect(sheet).toContain("import '@fontsource/press-start-2p';");
  });
});
