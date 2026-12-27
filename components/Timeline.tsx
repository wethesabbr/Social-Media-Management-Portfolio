"use client";

import Image from "next/image";
import { AnimatePresence, motion, useScroll, useSpring } from "motion/react";
import { Building2, Plus } from "lucide-react";
import { useId, useRef, useState } from "react";
import { Reveal } from "./ui/Reveal";
import { experience } from "@/data/experience";
import type { ExperienceEntry } from "@/data/types";
import { cn } from "@/lib/cn";

export function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 60%"] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });

  return (
    <ol ref={ref} className="relative">
      <li aria-hidden="true" className="absolute bottom-6 left-5 top-5 w-px bg-line">
        <motion.span style={{ scaleY: progress }} className="block h-full origin-top bg-fg/60" />
      </li>
      {experience.map((entry) => (
        <li key={`${entry.company}-${entry.period}`} className="relative">
          <Reveal>
            <Entry entry={entry} />
          </Reveal>
        </li>
      ))}
    </ol>
  );
}

function Entry({ entry }: { entry: ExperienceEntry }) {
  const { responsibilities } = entry;
  const [open, setOpen] = useState(false);
  const panelId = useId();

  return (
    <article className="grid grid-cols-[2.5rem_1fr] gap-x-5 pb-12 md:gap-x-7">
      <div className="relative grid size-10 place-items-center overflow-hidden rounded-full border border-line bg-bg text-muted">
        {entry.logo ? (
          <Image src={entry.logo} alt="" fill sizes="40px" className="object-cover" />
        ) : (
          <Building2 size={16} strokeWidth={1.5} aria-hidden />
        )}
      </div>
      <div className="border-b border-line pb-10">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <h3 className="text-[1.75rem] leading-tight">{entry.company}</h3>
          {entry.role && <p className="text-[15px]">{entry.role}</p>}
        </div>
        <p className="mt-1 text-[13px] text-muted">{[entry.period, entry.location].filter(Boolean).join(" · ")}</p>
        {entry.description && <p className="mt-4 max-w-[34rem] text-[15px] leading-relaxed text-muted">{entry.description}</p>}
        {entry.roles && (
          <ul className="mt-5 space-y-5">
            {entry.roles.map((role) => (
              <li key={role.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-6">
                  <h4 className="font-sans text-[15px] font-medium tracking-normal">{role.title}</h4>
                  <p className="text-[13px] text-muted">{role.period}</p>
                </div>
                {role.description && <p className="mt-1 max-w-[34rem] text-[15px] leading-relaxed text-muted">{role.description}</p>}
              </li>
            ))}
          </ul>
        )}
        {responsibilities && (
          <>
            <button
              type="button"
              onClick={() => setOpen((value) => !value)}
              aria-expanded={open}
              aria-controls={panelId}
              className="group mt-3 -ml-1 flex h-11 items-center gap-2 px-1 text-sm font-medium"
            >
              <Plus size={15} strokeWidth={1.75} aria-hidden className={`transition-transform duration-500 ease-out-expo ${open ? "rotate-[135deg]" : "group-hover:rotate-90"}`} />
              What I did
            </button>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={panelId}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <ul className="space-y-2 pb-5 pt-2 text-[15px] leading-relaxed text-muted">
                    {responsibilities.map((item) => (
                      <li key={item} className="flex gap-3 before:mt-[0.8em] before:h-px before:w-3 before:shrink-0 before:bg-muted">
                        {item}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}
        <p className={cn("text-[13px] text-muted", responsibilities ? "mt-1" : "mt-5")}>{entry.skills.join(", ")}</p>
      </div>
    </article>
  );
}
