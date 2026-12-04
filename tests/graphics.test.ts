import { describe, it, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import { PALETTES } from '../renderer/palette';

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

  it('A2: Debh has a light outline, on the figure only', () => {
    const renderer = readFileSync('renderer/GameRenderer.ts', 'utf8');
    expect(renderer).toMatch(/new OutlineFilter\(/);
    expect(renderer).toMatch(/this\.rig\.root\.filters = \[outline\]/);
    // without this, inside the bloom of the scene Pixi skipped the filter and no outline was drawn
    expect(renderer).toMatch(/outline\.clipToViewport = false/);
  });

  it('A5: the gear on the shelves of the vault is darker and greyer than the real items', () => {
    const vault = readFileSync('renderer/vaultArt.ts', 'utf8');
    expect(vault).toMatch(/saturate\(45%\)/);
    expect(vault).toMatch(/rgba\(10,6,34,0\.68\)/);
  });
});
