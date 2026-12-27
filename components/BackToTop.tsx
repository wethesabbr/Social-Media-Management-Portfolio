"use client";

import { ArrowUp } from "lucide-react";

export function BackToTop() {
  return (
    <button type="button" onClick={() => window.scrollTo({ top: 0 })} className="group flex min-h-11 shrink-0 items-center gap-3 text-fg">
      Back to top
      <span className="relative grid size-10 place-items-center overflow-hidden rounded-full border border-line transition-colors duration-300 group-hover:border-button group-hover:bg-button group-hover:text-button-text">
        <ArrowUp size={16} strokeWidth={1.75} aria-hidden className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-8" />
        <ArrowUp size={16} strokeWidth={1.75} aria-hidden className="absolute translate-y-8 transition-transform duration-500 ease-out-expo group-hover:translate-y-0" />
      </span>
    </button>
  );
}
