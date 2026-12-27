"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { Tilt } from "./ui/Tilt";
import { personal } from "@/data/personal";

/** The profile picture. */
export function Portrait({ priority }: { priority?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-4%", "4%"]);

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[27rem]">
      <Tilt>
        <div className="relative aspect-[4/5] overflow-hidden rounded-[12px] bg-surface">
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
        </div>
      </Tilt>
    </div>
  );
}
