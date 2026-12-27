"use client";

import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import type { PointerEvent, ReactNode } from "react";

const spring = { stiffness: 160, damping: 18 };

/** Leans its content a few degrees towards the pointer. */
export function Tilt({ children, amount = 5, className }: { children: ReactNode; amount?: number; className?: string }) {
  const reduced = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useSpring(x, spring);
  const rotateY = useSpring(y, spring);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType === "touch") return;
    const box = event.currentTarget.getBoundingClientRect();
    y.set(((event.clientX - box.left) / box.width - 0.5) * amount * 2);
    x.set(-((event.clientY - box.top) / box.height - 0.5) * amount * 2);
  }
  function leave() {
    x.set(0);
    y.set(0);
  }

  return (
    <div className={className} onPointerMove={move} onPointerLeave={leave} style={{ perspective: 1000 }}>
      <motion.div style={{ rotateX, rotateY }} className="h-full">
        {children}
      </motion.div>
    </div>
  );
}
