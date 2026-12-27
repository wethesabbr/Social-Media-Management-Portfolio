"use client";

import { useInView } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/cn";

/** Renders **phrases** with a marker line that draws itself on scroll. */
export function RichText({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const visible = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  return (
    <p ref={ref} className={cn(visible && "is-visible", className)}>
      {text.split("**").map((part, index) =>
        index % 2 ? (
          <strong key={index} className="marker">
            {part}
          </strong>
        ) : (
          part
        ),
      )}
    </p>
  );
}
