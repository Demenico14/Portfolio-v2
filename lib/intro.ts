"use client";

import { useSyncExternalStore } from "react";

/**
 * Whether the page loader has finished. Entrance animations wait for this so they
 * play as the loader clears, not hidden underneath it.
 */
let done = false;
const listeners = new Set<() => void>();

export function markIntroDone() {
  if (done) return;
  done = true;
  listeners.forEach((l) => l());
}

export function useIntroDone() {
  return useSyncExternalStore(
    (cb) => {
      listeners.add(cb);
      return () => listeners.delete(cb);
    },
    () => done,
    () => false
  );
}
