"use client";

import Image from "next/image";
import type { SiteImage } from "@/data/types";

const papers = [
  { left: "6%", rest: "translate(0,-22%) rotate(-4deg)", open: "group-hover:[transform:translate(-14%,-52%)_rotate(-13deg)]" },
  { left: "30%", rest: "translate(0,-34%) rotate(2deg)", open: "group-hover:[transform:translate(-3%,-66%)_rotate(-3deg)]" },
  { left: "54%", rest: "translate(0,-24%) rotate(5deg)", open: "group-hover:[transform:translate(12%,-54%)_rotate(11deg)]" },
];

/** The folder from the reference. Hover to peek inside, press to spread the projects out or tidy them up. */
export function LabFolder({ images, spread, onToggle }: { images: SiteImage[]; spread: boolean; onToggle: () => void }) {
  return (
    <button type="button" onClick={onToggle} aria-pressed={spread} className="group flex w-[13.5rem] flex-col items-center gap-4 rounded-[12px] pt-16 [perspective:900px]">
      <span className="relative block h-32 w-full">
        <span className="absolute inset-x-2 -top-3 bottom-4 rounded-[10px] bg-mark" />
        {papers.map((paper, index) => (
          <span
            key={paper.left}
            style={{ left: paper.left, ["--rest" as string]: paper.rest }}
            className={`absolute top-0 block h-28 w-[42%] overflow-hidden rounded-[6px] border border-line bg-surface shadow-[0_8px_20px_-10px_rgba(0,0,0,0.35)] transition-transform duration-700 ease-out-expo [transform:var(--rest)] ${paper.open}`}
          >
            <Image src={images[index].src} alt="" fill sizes="96px" className="object-cover object-top" />
          </span>
        ))}
        <span className="absolute inset-0 origin-bottom transition-transform duration-700 ease-out-expo group-hover:[transform:rotateX(-24deg)] group-active:[transform:rotateX(-34deg)]">
          <svg viewBox="0 0 216 128" preserveAspectRatio="none" className="size-full overflow-visible drop-shadow-[0_10px_16px_rgba(0,0,0,0.1)]" aria-hidden="true">
            <path
              d="M8 0h92c4 0 6 1 8 4l8 11c2 2 4 3 7 3h85a8 8 0 0 1 8 8v94a8 8 0 0 1-8 8H8a8 8 0 0 1-8-8V8a8 8 0 0 1 8-8Z"
              fill="var(--surface)"
              stroke="var(--line)"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </span>
      </span>
      <span className="rounded-full bg-surface px-4 py-2 text-[13px] font-medium transition-colors group-hover:bg-mark">
        {spread ? "Tidy them up" : "Spread them out"}
      </span>
    </button>
  );
}
