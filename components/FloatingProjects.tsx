"use client";

import Link from "next/link";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef, type RefObject } from "react";
import { BrowserFrame, PhoneFrame, PlainFrame } from "./ui/Frames";
import { floatingPreviews } from "@/data/projects";
import { useIntroDone } from "@/lib/intro";

const frames = { plain: PlainFrame, phone: PhoneFrame, browser: BrowserFrame };
const SECONDS_PER_TURN = 110;
const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

/**
 * Project previews that drift around the headline on a wide ring.
 * On large screens they sharpen at the top and dissolve towards the bottom, as in the reference.
 * On phones the ring is wider than the screen, so previews pass above and below the text.
 */
export function FloatingProjects({ areaRef }: { areaRef: RefObject<HTMLElement | null> }) {
  const ready = useIntroDone();
  const reduced = useReducedMotion();
  const stage = useRef<HTMLDivElement>(null);
  const hovered = useRef(-1);

  useEffect(() => {
    const area = areaRef.current;
    const root = stage.current;
    if (!ready || !area || !root) return;

    const tiles = Array.from(root.querySelectorAll<HTMLElement>("[data-tile]"));
    const hover = tiles.map(() => 0);
    const pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let size = { w: area.clientWidth, h: area.clientHeight };
    let turn = 0;
    let speed = 1;
    let frame = 0;
    let last = performance.now();
    const start = last;

    function draw(now: number) {
      const dt = Math.min(now - last, 50) / 1000;
      last = now;
      const { w, h } = size;
      const phone = w < 768;
      const radiusX = phone ? w * 0.6 : Math.min(w * 0.4, 640);
      const radiusY = phone ? h * 0.385 : Math.min(h * 0.4, 410);
      const scale = phone ? clamp(w / 390, 0.85, 1.35) * 0.66 : clamp(w / 1440, 0.66, 1.12) * clamp(h / 860, 0.72, 1.1);
      const scrolled = clamp(window.scrollY / h);

      speed += ((hovered.current >= 0 ? 0 : 1) - speed) * Math.min(1, dt * 5);
      if (!reduced) turn += (dt * speed * 360) / SECONDS_PER_TURN;
      pointer.x += (pointer.tx - pointer.x) * Math.min(1, dt * 4);
      pointer.y += (pointer.ty - pointer.y) * Math.min(1, dt * 4);

      tiles.forEach((tile, index) => {
        const item = floatingPreviews[index];
        const enter = reduced ? 1 : easeOut(clamp((now - start - 150 - index * 75) / 1500));
        const degrees = (index / tiles.length) * 360 + turn + scrolled * 40 - (1 - enter) * 70;
        const angle = ((degrees - 90) * Math.PI) / 180;
        const spread = 0.55 + 0.45 * enter + scrolled * 0.16;
        const bob = reduced ? 0 : Math.sin(now / 1700 + index * 1.9) * 7;
        const pull = 34 * item.depth;

        hover[index] += ((hovered.current === index ? 1 : 0) - hover[index]) * Math.min(1, dt * 9);
        const over = hover[index];

        const x = Math.cos(angle) * radiusX * spread - pointer.x * pull;
        const y = Math.sin(angle) * radiusY * spread + bob - pointer.y * pull;

        // Distance from the top of the ring, from 0 (top) to 180 (bottom).
        const fromTop = Math.abs((((degrees + 180) % 360) + 360) % 360 - 180);
        const fade = phone ? 0 : clamp((fromTop - 104) / 52);
        const blur = Math.round((fade * 9 + (1 - enter) * 8) * (1 - over) * 2) / 2;
        const opacity = enter * (phone ? 1 : 1 - clamp((fromTop - 138) / 24));

        tile.style.transform =
          `translate(-50%,-50%) translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) ` +
          `rotateX(${(pointer.y * 9 * item.depth).toFixed(2)}deg) rotateY(${(-pointer.x * 12 * item.depth).toFixed(2)}deg) ` +
          `rotate(${(item.rotation * (1 - over)).toFixed(2)}deg) scale(${(scale * (0.7 + 0.3 * enter) * (1 + over * 0.14)).toFixed(3)})`;
        tile.style.filter = blur > 0 ? `blur(${blur}px)` : "";
        tile.style.opacity = opacity.toFixed(3);
        tile.style.pointerEvents = opacity > 0.6 ? "auto" : "none";
        tile.style.zIndex = over > 0.05 ? "5" : "1";
      });

      if (!reduced) frame = requestAnimationFrame(draw);
    }

    const move = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      pointer.tx = (event.clientX / window.innerWidth - 0.5) * 2;
      pointer.ty = (event.clientY / window.innerHeight - 0.5) * 2;
    };
    const resize = new ResizeObserver(() => {
      size = { w: area.clientWidth, h: area.clientHeight };
      if (reduced) draw(performance.now());
    });
    // Nothing is drawn while the hero is off screen.
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(draw);
      }
    });

    resize.observe(area);
    visibility.observe(area);
    window.addEventListener("pointermove", move, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
      window.removeEventListener("pointermove", move);
    };
  }, [areaRef, ready, reduced]);

  // Decorative shortcuts: keyboard and screen reader users get the same projects in the gallery.
  return (
    <div ref={stage} aria-hidden="true" className="absolute left-1/2 top-1/2 size-0 [perspective:1100px]">
      {floatingPreviews.map((item, index) => {
        const Frame = frames[item.frame];
        return (
          <Link
            key={item.image.src}
            href={`/projects/${item.slug}`}
            tabIndex={-1}
            data-tile
            onPointerEnter={(event) => {
              if (event.pointerType !== "touch") hovered.current = index;
            }}
            onPointerLeave={() => {
              hovered.current = -1;
            }}
            style={{ width: item.width, opacity: 0 }}
            className="absolute left-0 top-0 block will-change-transform"
          >
            <Frame image={{ ...item.image, alt: "" }} sizes="240px" priority={index < 4} />
          </Link>
        );
      })}
    </div>
  );
}
