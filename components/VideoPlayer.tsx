"use client";

import { Play } from "lucide-react";
import { useRef, useState } from "react";
import type { SiteImage } from "@/data/types";

/** Shows the image as a poster. The video only downloads once someone presses play. */
export function VideoPlayer({ image, src }: { image: SiteImage; src: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [started, setStarted] = useState(false);

  const play = () => {
    setStarted(true);
    video.current?.focus();
    video.current?.play().catch(() => {});
  };

  return (
    <div className="group/video relative">
      <video
        ref={video}
        src={src}
        poster={image.src}
        width={image.width}
        height={image.height}
        aria-label={image.alt}
        controls={started}
        playsInline
        preload="none"
        onPlay={(event) => {
          for (const other of document.querySelectorAll("video")) if (other !== event.currentTarget) other.pause();
        }}
        style={{ aspectRatio: `${image.width} / ${image.height}` }}
        className="h-auto w-full bg-black object-cover"
      />
      {!started && (
        <button type="button" onClick={play} aria-label={`Play video: ${image.alt}`} className="absolute inset-0 grid cursor-pointer place-items-center">
          <span className="grid size-16 place-items-center rounded-full bg-white/90 text-black shadow-lg transition-transform duration-300 ease-out-expo group-hover/video:scale-110">
            <Play size={22} strokeWidth={1.75} fill="currentColor" aria-hidden className="translate-x-0.5" />
          </span>
        </button>
      )}
    </div>
  );
}
