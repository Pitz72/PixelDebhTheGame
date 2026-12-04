import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { publicFile } from '../services/publicFile';

const read = (file: string) => readFileSync(file, 'utf8');

/** Every source file of the game itself (not the tools, the tests or the site). */
function sources(dir: string, out: string[] = []): string[] {
  for (const name of readdirSync(dir)) {
    if (['node_modules', 'dist', 'site', 'tools', 'tests', 'src-tauri', 'public', 'exe', 'docs', 'log', '.git'].includes(name)) continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) sources(path, out);
    else if (/\.(tsx?|css|html)$/.test(name) && !name.endsWith('-sheet.html')) out.push(path);
  }
  return out;
}

describe('the web build (Itch.io serves a web game from a sub-folder)', () => {
  it('is built with relative paths', () => {
    expect(read('vite.config.ts')).toMatch(/^\s*base:\s*'\.\/',/m);
  });

  it('never asks for a file of public/ with a path from the root', () => {
    const publicNames = readdirSync('public');
    expect(publicNames.length).toBeGreaterThan(0);
    for (const file of sources('.')) {
      const src = read(file);
      for (const name of publicNames) {
        expect(src, `${file} asks for /${name}`).not.toMatch(new RegExp(`["'\`(]/${name.replace('.', '\.')}`));
      }
    }
  });

  it('the Itch.io tool builds without the tournament key and checks what Itch.io asks', () => {
    const tool = read('tools/itch/build_web.mjs');
    expect(tool).toContain("VITE_PIXELDEBH_TORNEO_CHIAVE: ''");
    expect(tool).toContain('MAX_FILES = 1000');
    expect(tool).toMatch(/exe', 'itch'/); // exe/ is kept out of git
    expect(read('.gitignore')).toMatch(/^exe\/$/m);
  });

  it('builds the path of a public file on the base, whatever it is', () => {
    expect(publicFile('audio/music/')).toMatch(/(^|\/)audio\/music\/$/);
    expect(publicFile('/pixeldebh-logo.png')).not.toContain('//pixeldebh');
    expect(publicFile('pixeldebh-logo.png').endsWith('/pixeldebh-logo.png')).toBe(true);
  });
});
