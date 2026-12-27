"use client";

import { useSyncExternalStore } from "react";

/** Lets the hero wait for the loading screen without wrapping the app in a provider. */
let done = false;
const listeners = new Set<() => void>();

export function finishIntro() {
  done = true;
  listeners.forEach((notify) => notify());
}

export function useIntroDone() {
  return useSyncExternalStore(
    (notify) => {
      listeners.add(notify);
      return () => listeners.delete(notify);
    },
    () => done,
    () => false,
  );
}
