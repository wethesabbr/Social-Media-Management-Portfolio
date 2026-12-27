"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const ease = [0.16, 1, 0.3, 1] as const;

/** Fades and lifts its content once, when it scrolls into view. */
export function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 0.9, delay, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/** Raises each word of a heading out of a blur, one after the other. */
export function TextReveal({
  children,
  as = "h2",
  className,
  delay = 0,
}: {
  children: string;
  as?: "h1" | "h2" | "h3" | "p";
  className?: string;
  delay?: number;
}) {
  const Tag = motion[as];
  return (
    <Tag
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ staggerChildren: 0.07, delayChildren: delay }}
      className={className}
    >
      {children.split(" ").map((word, index) => (
        <span key={index}>
          {index > 0 && " "}
          <motion.span
            className="inline-block"
            variants={{
              hidden: { opacity: 0, y: "0.45em", filter: "blur(8px)" },
              shown: { opacity: 1, y: 0, filter: "blur(0px)" },
            }}
            transition={{ duration: 0.8, ease }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
