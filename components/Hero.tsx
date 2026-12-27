"use client";

import { motion } from "motion/react";
import { ArrowDown, Folder } from "lucide-react";
import { useRef } from "react";
import { FloatingProjects } from "./FloatingProjects";
import { Button } from "./ui/Button";
import { personal } from "@/data/personal";
import { useIntroDone } from "@/lib/intro";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const ready = useIntroDone();
  const ref = useRef<HTMLElement>(null);
  const lines = [`Hi, I’m ${personal.firstName}.`, ...personal.headline];
  const appear = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: ready ? { opacity: 1, y: 0 } : undefined,
    transition: { duration: 0.9, delay, ease },
  });

  return (
    <section id="home" ref={ref} aria-label="Introduction" className="relative flex h-svh max-h-[1080px] min-h-[640px] items-center justify-center overflow-x-clip">
      <FloatingProjects areaRef={ref} />

      <div className="pointer-events-none relative z-10 w-full max-w-[43rem] px-6 pt-6 text-center">
        <motion.p {...appear(0.5)} className="mb-5 inline-flex items-center gap-2.5 text-[13px] text-muted">
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inset-0 animate-ping rounded-full bg-fg opacity-40" />
            <span className="relative size-2 rounded-full bg-fg" />
          </span>
          {personal.availability}
        </motion.p>

        <motion.h1
          initial="hidden"
          animate={ready ? "shown" : "hidden"}
          transition={{ staggerChildren: 0.075, delayChildren: 0.15 }}
          className="pointer-events-auto text-[clamp(2.6rem,min(6.2vw,9.2vh),4.9rem)] leading-[1.02]"
        >
          {lines.map((line, lineIndex) => (
            <span key={line} className="block">
              {line.split(" ").map((word, index) => (
                <span key={index}>
                  {index > 0 && " "}
                  <motion.span
                    variants={{
                      hidden: { opacity: 0, y: "0.4em", filter: "blur(12px)" },
                      shown: { opacity: 1, y: 0, filter: "blur(0px)" },
                    }}
                    transition={{ duration: 1, ease }}
                    className="inline-block"
                  >
                    <span className={lineIndex === 0 ? "text-muted transition-colors duration-500 hover:text-fg" : undefined}>{word}</span>
                  </motion.span>
                </span>
              ))}{" "}
            </span>
          ))}
        </motion.h1>

        <motion.p {...appear(0.75)} className="mx-auto mt-6 max-w-[27rem] text-[15px] leading-relaxed text-muted md:text-base">
          {personal.intro}
        </motion.p>
        <motion.div {...appear(0.9)} className="pointer-events-auto mt-7 inline-block">
          <Button href="/#work" icon={Folder}>
            Explore My Work
          </Button>
        </motion.div>
      </div>

      <motion.a
        {...appear(1.3)}
        href="#about"
        className="absolute bottom-6 left-1/2 z-10 hidden -translate-x-1/2 items-center gap-2 text-[13px] text-muted transition-colors hover:text-fg md:flex"
      >
        Meet me <ArrowDown size={14} strokeWidth={1.75} aria-hidden />
      </motion.a>
    </section>
  );
}
