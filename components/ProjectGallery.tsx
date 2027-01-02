"use client";

import { AnimatePresence, motion, useInView } from "motion/react";
import { useRef, useState } from "react";
import { GraphicsCarousel } from "./GraphicsCarousel";
import { LabFolder } from "./LabFolder";
import { ProjectCard } from "./ProjectCard";
import { Reveal, TextReveal } from "./ui/Reveal";
import { graphics } from "@/data/graphics";
import { projects } from "@/data/projects";
import { projectCategories, type ProjectCategory } from "@/data/types";
import { cn } from "@/lib/cn";

type Filter = "All" | ProjectCategory;
const filters: Filter[] = ["All", ...projectCategories];
/** The graphic samples sit under "All" and "Graphics", next to the projects. */
const samplesFor = (filter: Filter) => (filter === "All" || filter === "Graphics" ? graphics.length : 0);
const countFor = (filter: Filter) =>
  samplesFor(filter) + (filter === "All" ? projects.length : projects.filter((project) => project.category === filter).length);
const folderImages = [projects[1], projects[0], projects[2]].map((project) => project.cover.images[0]);

/** Where each card lies before it settles into the grid: x and y in pixels, then degrees. */
const scatter = [
  [46, 60, -7],
  [-60, 20, 6],
  [70, -40, 8],
  [10, 50, -5],
  [-70, -20, 7],
  [50, 30, -8],
  [-40, -50, 5],
] as const;

/** Splits the cards into rows of two and three, so the grid never leaves a gap. */
function rowsFor(count: number) {
  const rows: number[] = [];
  let left = count;
  while (left > 0) {
    if (left === 1 && rows.length > 0) {
      const last = rows.pop()!;
      rows.push(...(last === 2 ? [3] : [2, 2]));
      break;
    }
    const next = Math.min(left, rows.length % 2 ? 3 : 2);
    rows.push(next);
    left -= next;
  }
  return rows;
}

function spansFor(count: number) {
  let wideFirst = true;
  return rowsFor(count).flatMap((size) => {
    if (size === 3) return ["lg:col-span-4", "lg:col-span-4", "lg:col-span-4"];
    if (size === 1) return ["lg:col-span-8"];
    const pair = wideFirst ? ["lg:col-span-7", "lg:col-span-5"] : ["lg:col-span-5", "lg:col-span-7"];
    wideFirst = !wideFirst;
    return pair;
  });
}

export function ProjectGallery() {
  const [filter, setFilter] = useState<Filter>("All");
  const [spread, setSpread] = useState(false);
  const shown = projects.filter((project) => filter === "All" || project.category === filter);
  const spans = spansFor(shown.length);

  return (
    <section id="work" className="overflow-x-clip py-24 md:py-36">
      <div className="shell">
        <div className="flex flex-col gap-12 md:flex-row md:items-end md:justify-between">
          <div>
            <TextReveal className="section-title">My Lab.</TextReveal>
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-[27rem] text-[17px] leading-relaxed text-muted">
                A collection of ideas, projects, and digital experiences brought to life.
              </p>
            </Reveal>
          </div>
          <Reveal className="self-center md:self-auto md:pr-6">
            <LabFolder images={folderImages} spread={spread} onToggle={() => setSpread((value) => !value)} />
          </Reveal>
        </div>

        <div className="-mx-5 mt-12 overflow-x-auto px-5 py-1 [scrollbar-width:none] md:mx-0 md:px-0" role="group" aria-label="Filter projects by category">
          <div className="flex w-max gap-2">
            {filters.map((item) => (
              <button
                key={item}
                type="button"
                aria-pressed={filter === item}
                onClick={() => setFilter(item)}
                className={cn(
                  "relative h-11 rounded-full px-4.5 text-sm transition-colors duration-300",
                  filter === item ? "text-button-text" : "text-muted hover:text-fg",
                )}
              >
                {filter === item && (
                  <motion.span layoutId="filter-active" transition={{ type: "spring", bounce: 0.15, duration: 0.55 }} className="absolute inset-0 rounded-full bg-button" />
                )}
                <span className="relative">
                  {item} <span className="ml-1 text-xs tabular-nums opacity-60">{countFor(item)}</span>
                </span>
              </button>
            ))}
          </div>
        </div>
        <p className="sr-only" aria-live="polite">
          {countFor(filter)} items shown
        </p>
      </div>

      {filter === "Graphics" && <GraphicsCarousel className="mb-14 mt-8" />}

      <div className="shell">
        <motion.ul layout className="relative mt-8 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-y-14">
          <AnimatePresence mode="popLayout" initial={false}>
            {shown.map((project, index) => (
              <motion.li
                key={project.slug}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92, transition: { duration: 0.25 } }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className={cn(spans[index], shown.length % 2 === 1 && index === shown.length - 1 && "sm:max-lg:col-span-2")}
              >
                <Settle index={index} spread={spread}>
                  <ProjectCard project={project} />
                </Settle>
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
      </div>

      {filter === "All" && <GraphicsCarousel className="mt-16" />}
    </section>
  );
}

/** Cards arrive as a loose pile and straighten once they are in view. */
function Settle({ index, spread, children }: { index: number; spread: boolean; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const [x, y, rotate] = scatter[index % scatter.length];
  const loose = spread || !inView;

  return (
    <div ref={ref}>
      <motion.div
        initial={false}
        animate={loose ? { x, y, rotate, scale: spread ? 0.94 : 0.9 } : { x: 0, y: 0, rotate: 0, scale: 1 }}
        transition={{ type: "spring", stiffness: 70, damping: 16, delay: (index % 3) * 0.06 }}
      >
        {children}
      </motion.div>
    </div>
  );
}
