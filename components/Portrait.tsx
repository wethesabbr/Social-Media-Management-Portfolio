"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef, type ReactNode } from "react";
import { Tilt } from "./ui/Tilt";
import { personal } from "@/data/personal";

/** The profile picture with its name label and an optional floating detail. */
export function Portrait({ detail, priority }: { detail?: ReactNode; priority?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);
  const detailY = useTransform(scrollYProgress, [0, 1], [50, -50]);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[27rem]">
      <Tilt>
        <figure className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-surface">
          <motion.div style={{ y }} className="absolute -inset-y-[5%] inset-x-0">
            <Image
              src={personal.portrait.src}
              alt={personal.portrait.alt}
              fill
              priority={priority}
              sizes="(min-width: 768px) 27rem, 90vw"
              className="object-cover object-[50%_20%]"
            />
          </motion.div>
          <figcaption className="absolute inset-x-4 bottom-4 flex flex-wrap items-baseline justify-between gap-x-4 rounded-[8px] bg-bg px-4 py-3 text-[13px]">
            <span className="font-medium">{personal.name}</span>
            <span className="text-muted">{personal.specialties[1]}</span>
          </figcaption>
        </figure>
      </Tilt>
      {detail && (
        <motion.div style={{ y: detailY, rotate: 8 }} className="absolute -left-4 top-[14%] md:-left-14">
          {detail}
        </motion.div>
      )}
    </div>
  );
}
