"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";
import { Reveal } from "./ui/Reveal";
import { graphics } from "@/data/graphics";
import { toolLogos } from "@/data/skills";

/** Lines the first card up with the text above while the row runs off the right edge. */
const inset = "max(clamp(1.25rem, 4vw, 3rem), calc((100% - 77rem) / 2 + 3rem))";

/** The graphic samples in My Work: one row of numbered cards that scrolls sideways. Each card opens its full image. */
export function GraphicsCarousel({ className }: { className?: string }) {
  const row = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });

  const move = (direction: 1 | -1) => {
    const [first, second] = row.current?.children ?? [];
    if (!first || !second) return;
    row.current?.scrollBy({ left: direction * (second.getBoundingClientRect().left - first.getBoundingClientRect().left), behavior: "smooth" });
  };

  const arrows = [
    { label: "Previous graphic", Icon: ArrowLeft, direction: -1, disabled: edge.start },
    { label: "Next graphic", Icon: ArrowRight, direction: 1, disabled: edge.end },
  ] as const;

  return (
    <div role="group" aria-label="Graphic samples" className={className}>
      <div className="shell flex items-center justify-between gap-6">
        <h3 className="text-[1.75rem] leading-tight">Carousel graphics</h3>
        <div className="flex gap-2">
          {arrows.map(({ label, Icon, direction, disabled }) => (
            <button
              key={label}
              type="button"
              aria-label={label}
              aria-disabled={disabled}
              onClick={() => move(direction)}
              className="grid size-11 place-items-center rounded-full bg-button text-button-text transition-[opacity,scale] duration-300 active:scale-95 aria-disabled:cursor-default aria-disabled:opacity-25"
            >
              <Icon size={18} strokeWidth={1.75} aria-hidden />
            </button>
          ))}
        </div>
      </div>

      <Reveal className="mt-5 bg-surface">
        <ul
          ref={row}
          onScroll={({ currentTarget: { scrollLeft, scrollWidth, clientWidth } }) => {
            const start = scrollLeft < 8;
            const end = scrollLeft + clientWidth > scrollWidth - 8;
            if (start !== edge.start || end !== edge.end) setEdge({ start, end });
          }}
          style={{ paddingInline: inset, scrollPaddingInline: inset }}
          className="flex snap-x snap-mandatory gap-3 overflow-x-auto overscroll-x-contain py-3 [scrollbar-width:none] md:gap-4 md:py-4"
        >
          {graphics.map((graphic, index) => (
            <li key={graphic.src} className="w-[72vw] max-w-[25rem] shrink-0 snap-start">
              <a
                href={graphic.src}
                target="_blank"
                rel="noreferrer"
                aria-label={`Open graphic ${index + 1} in full size`}
                className="group relative block overflow-hidden rounded-[18px] text-white focus-visible:-outline-offset-8 focus-visible:outline-white"
              >
                <Image
                  src={graphic.src}
                  alt={graphic.alt}
                  width={graphic.width}
                  height={graphic.height}
                  sizes="(min-width: 560px) 25rem, 72vw"
                  className="h-auto w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                />
                <ArrowUpRight
                  size={28}
                  strokeWidth={2}
                  aria-hidden
                  className="absolute right-4 top-4 transition-transform duration-300 ease-out-expo group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
                <span aria-hidden className="absolute bottom-4 left-5 text-lg font-medium tabular-nums">
                  {index + 1}
                </span>
              </a>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 px-1 pb-2 pt-4 text-[15px]">
                <p className="text-muted">{graphic.tools.length > 1 ? "Tools used:" : "Tool used:"}</p>
                <ul className="flex flex-wrap gap-x-4 gap-y-2">
                  {graphic.tools.map((tool) => (
                    <li key={tool} className="flex items-center gap-2">
                      {toolLogos[tool] && <Image src={toolLogos[tool]} alt="" width={28} height={28} className="size-7 rounded-full ring-1 ring-line" />}
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </Reveal>
    </div>
  );
}
