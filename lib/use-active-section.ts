"use client";

import { useEffect, useState } from "react";

/** Returns the id of the section that currently crosses the upper-middle of the screen. */
export function useActiveSection(ids: readonly string[], enabled = true) {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join(",");

  useEffect(() => {
    if (!enabled) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const hit = entries.find((entry) => entry.isIntersecting);
        if (hit) setActive(hit.target.id);
      },
      { root: document, rootMargin: "-38% 0px -60% 0px" },
    );
    key.split(",").forEach((id) => {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    });
    return () => observer.disconnect();
  }, [key, enabled]);

  return active;
}
