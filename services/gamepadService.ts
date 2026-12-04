/**
 * The gamepad, on the browser side (the mapping and the logic are in engine/gamepad.ts and are tested there).
 *
 * Two jobs:
 *  - in the menus (title, options, pause...) the pad is turned into the keys those screens already understand
 *    (arrows, Enter, Escape), so every screen works with a pad without knowing about it. `startMenuPad()` runs
 *    for the whole life of the app; while a game is running `suppressMenuPad(true)` mutes it, because then the
 *    game reads the pad itself (`readPad()` every frame).
 *  - `usePadConnected()` tells the screens whether there is a pad, to show its hints.
 * Browsers (and the WebView) only report a pad after one of its buttons has been pressed once.
 */
import { useSyncExternalStore } from 'react';
import { MENU_KEY, MenuPadRepeater, padMenu, type MenuKey, type PadSnapshot } from '../engine/gamepad';

/**
 * The pad to read, as a snapshot, or null: the first connected one with the standard layout (the one the button
 * numbers in engine/gamepad.ts are written for), otherwise the first connected one at all. A wheel, a joystick or a
 * virtual device listed before the real pad no longer takes its place.
 */
export function readPad(): PadSnapshot | null {
  if (typeof navigator === 'undefined' || typeof navigator.getGamepads !== 'function') return null;
  const pads = Array.from(navigator.getGamepads()).filter((p): p is Gamepad => !!p && p.connected);
  const pad = pads.find(p => p.mapping === 'standard') ?? pads[0];
  if (!pad) return null;
  return { buttons: pad.buttons.map(b => b.pressed || b.value > 0.55), axes: Array.from(pad.axes) };
}

let menuSuppressed = false;

/** True while the game itself reads the pad (a game running and not paused): the menu keys stay quiet. */
export function suppressMenuPad(on: boolean): void {
  menuSuppressed = on;
}

/** Starts turning the pad into menu keys. Returns the function that stops it. */
export function startMenuPad(): () => void {
  const repeater = new MenuPadRepeater();
  let held: Partial<Record<MenuKey, boolean>> = {};
  let raf = 0;
  const loop = (now: number) => {
    // always look, even when muted, so a button held when the menus come back does not count as a new press
    const menu = padMenu(readPad());
    const fire = repeater.step(menu, now);
    if (!menuSuppressed) {
      for (const key of fire) {
        // a direction held down comes again and again, marked as a repeat like a held key: the screens that change
        // something once per press (a switch, a letter confirmed) can tell it apart
        const repeat = held[key] === true;
        window.dispatchEvent(new KeyboardEvent('keydown', { key: MENU_KEY[key], repeat, bubbles: true, cancelable: true }));
      }
    }
    held = menu;
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);
  return () => cancelAnimationFrame(raf);
}

const connectedListeners = new Set<() => void>();
let installed = false;

function installConnectionEvents(): void {
  if (installed || typeof window === 'undefined') return;
  installed = true;
  const notify = () => connectedListeners.forEach(l => l());
  window.addEventListener('gamepadconnected', notify);
  window.addEventListener('gamepaddisconnected', notify);
}

/** True while a pad is connected (and has been touched once). Redraws the component when that changes. */
export function usePadConnected(): boolean {
  installConnectionEvents();
  return useSyncExternalStore(
    cb => {
      connectedListeners.add(cb);
      return () => connectedListeners.delete(cb);
    },
    () => readPad() !== null,
    () => false
  );
}
