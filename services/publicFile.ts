/**
 * A file of `public/` as the page must ask for it. The game is built with relative paths (`base: './'` in
 * vite.config.ts), so it works wherever it is served from: the root of the desktop app, a local server, or the
 * sub-folder Itch.io gives a web game. A path beginning with "/" would only work at the root.
 */
export function publicFile(path: string): string {
  const base = import.meta.env.BASE_URL ?? '/';
  return (base.endsWith('/') ? base : `${base}/`) + path.replace(/^\/+/, '');
}
