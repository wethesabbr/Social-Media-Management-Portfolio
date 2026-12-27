"use client";

import { useEffect, useRef } from "react";

/** A faint dot texture that lights up around the pointer. Place it inside a positioned parent. */
export function DotField() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    const parent = element?.parentElement;
    if (!element || !parent) return;
    const move = (event: PointerEvent) => {
      const box = parent.getBoundingClientRect();
      element.style.setProperty("--mx", `${event.clientX - box.left}px`);
      element.style.setProperty("--my", `${event.clientY - box.top}px`);
      element.style.opacity = "0.55";
    };
    const leave = () => {
      element.style.opacity = "0";
    };
    parent.addEventListener("pointermove", move);
    parent.addEventListener("pointerleave", leave);
    return () => {
      parent.removeEventListener("pointermove", move);
      parent.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0" aria-hidden="true">
      <div className="dots absolute inset-0 opacity-[0.11]" />
      <div
        ref={ref}
        className="dots absolute inset-0 opacity-0 transition-opacity duration-500 [mask-image:radial-gradient(220px_circle_at_var(--mx,50%)_var(--my,50%),#000,transparent)]"
      />
    </div>
  );
}
