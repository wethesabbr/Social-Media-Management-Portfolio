"use client";

import Image from "next/image";
import { motion, useAnimate } from "motion/react";
import { useEffect, useState } from "react";
import { personal } from "@/data/personal";
import { finishIntro } from "@/lib/intro";

/** The avatar pops in, then flies to its place in the navigation while the page appears. */
export function LoadingScreen() {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const [gone, setGone] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function play() {
      if (document.documentElement.dataset.intro === "seen") {
        finishIntro();
        setGone(true);
        return;
      }
      try {
        sessionStorage.setItem("intro", "1");
      } catch {
        // Some browsers block storage. The intro then plays on every load.
      }
      await animate("[data-badge]", { scale: [0, 1], opacity: [0, 1], rotate: [-14, 0] }, { type: "spring", bounce: 0.4, duration: 0.7 });
      if (cancelled) return;

      const badge = scope.current?.querySelector("[data-badge]")?.getBoundingClientRect();
      const target = document.querySelector("[data-nav-avatar]")?.getBoundingClientRect();
      finishIntro();
      if (badge && target) {
        const move = {
          x: target.left + target.width / 2 - (badge.left + badge.width / 2),
          y: target.top + target.height / 2 - (badge.top + badge.height / 2),
          scale: target.width / badge.width,
        };
        animate("[data-badge]", move, { duration: 0.75, ease: [0.76, 0, 0.24, 1] });
      }
      await animate("[data-backdrop]", { opacity: 0 }, { duration: 0.6, delay: 0.2 });
      if (!cancelled) setGone(true);
    }

    play();
    return () => {
      cancelled = true;
    };
  }, [animate, scope]);

  if (gone) return null;

  return (
    <div ref={scope} className="intro pointer-events-none fixed inset-0 z-[100] grid place-items-center" aria-hidden="true">
      <div data-backdrop className="absolute inset-0 bg-bg" />
      <motion.div
        data-badge
        initial={{ scale: 0, opacity: 0 }}
        className="relative size-24 overflow-hidden rounded-full border-4 border-raised bg-raised shadow-[0_18px_40px_-14px_rgba(0,0,0,0.3)]"
      >
        <Image src={personal.avatar} alt="" fill sizes="96px" priority className="object-cover" />
      </motion.div>
    </div>
  );
}
