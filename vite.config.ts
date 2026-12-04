import path from 'path';
import { readFileSync } from 'node:fs';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

const pkg = JSON.parse(readFileSync(path.resolve(__dirname, 'package.json'), 'utf-8'));

export default defineConfig({
  // Relative paths everywhere: the same build works at the root of the desktop app and in the sub-folder Itch.io
  // serves a web game from. Files of public/ are asked for through services/publicFile.ts.
  base: './',
  define: {
    __APP_VERSION__: JSON.stringify(pkg.version),
  },
  // The development server answers this PC only. To try the game from a phone or another PC of the house network,
  // start it with `npm run dev -- --host` for that time.
  server: {
    port: 3000,
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, '.'),
    },
  },
});
