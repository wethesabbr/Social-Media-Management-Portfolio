"use client";

import { AnimatePresence, motion } from "motion/react";
import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";

const subscribe = (notify: () => void) => {
  const observer = new MutationObserver(notify);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};
const readTheme = () => document.documentElement.dataset.theme === "dark";

export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, readTheme, () => false);

  function toggle() {
    const root = document.documentElement;
    const apply = () => {
      if (isDark) delete root.dataset.theme;
      else root.dataset.theme = "dark";
      try {
        localStorage.setItem("theme", isDark ? "light" : "dark");
      } catch {
        // Private browsing can block storage. The theme still changes for this visit.
      }
    };
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (document.startViewTransition && !still) document.startViewTransition(apply);
    else apply();
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="grid size-11 shrink-0 place-items-center overflow-hidden rounded-full bg-surface/85 text-fg backdrop-blur-xl transition-colors hover:bg-mark"
    >
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={isDark ? "dark" : "light"}
          initial={{ y: 16, rotate: -40, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          exit={{ y: -16, rotate: 40, opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          {isDark ? <Sun size={17} strokeWidth={1.75} /> : <Moon size={17} strokeWidth={1.75} />}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
