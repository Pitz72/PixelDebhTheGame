/**
 * The trophies earned and not yet announced. The game screen adds to the queue and the app shows it, one banner at a
 * time (components/TrophyToast.tsx): kept outside the game screen, the banner of a trophy earned with the last blow
 * still has its seconds on the victory screen (or the game over), instead of going away with the game.
 */
import { useSyncExternalStore } from 'react';
import type { TrophyDef } from '../trophies';

let queue: readonly TrophyDef[] = [];
const listeners = new Set<() => void>();
const emit = () => listeners.forEach(l => l());

export function announceTrophy(trophy: TrophyDef): void {
  queue = [...queue, trophy];
  emit();
}

/** The banner in sight has had its time: the next one, if any. */
export function trophyShown(): void {
  queue = queue.slice(1);
  emit();
}

export function useTrophyQueue(): readonly TrophyDef[] {
  return useSyncExternalStore(
    cb => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => queue,
    () => queue
  );
}
