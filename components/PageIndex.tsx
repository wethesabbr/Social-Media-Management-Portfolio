"use client";

import { motion } from "motion/react";
import { useActiveSection } from "@/lib/use-active-section";
import { cn } from "@/lib/cn";

/** "On this page" list that follows the reader. */
export function PageIndex({ chapters }: { chapters: { id: string; label: string }[] }) {
  const active = useActiveSection(chapters.map((chapter) => chapter.id));
  return (
    <nav aria-label="On this page" className="hidden lg:block">
      <div className="sticky top-32">
        <p className="eyebrow mb-4">On this page</p>
        <ul className="border-l border-line">
          {chapters.map((chapter) => (
            <li key={chapter.id} className="relative">
              {active === chapter.id && <motion.span layoutId="chapter" className="absolute -left-px top-0 h-full w-px bg-fg" />}
              <a
                href={`#${chapter.id}`}
                aria-current={active === chapter.id ? "true" : undefined}
                className={cn("block py-2 pl-4 text-sm transition-colors hover:text-fg", active === chapter.id ? "text-fg" : "text-muted")}
              >
                {chapter.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  );
}
