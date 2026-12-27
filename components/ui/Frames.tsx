import Image from "next/image";
import type { CSSProperties } from "react";
import type { SiteImage } from "@/data/types";
import { cn } from "@/lib/cn";

const shadow = "shadow-[0_16px_36px_-14px_rgba(0,0,0,0.32)]";

interface FrameProps {
  image: SiteImage;
  sizes: string;
  className?: string;
  style?: CSSProperties;
  priority?: boolean;
}

export function PhoneFrame({ image, sizes, className, style, priority }: FrameProps) {
  return (
    <div style={style} className={cn("relative aspect-[9/17.2] rounded-[14%/6.8%] bg-[#111]", shadow, className)}>
      <div className="absolute inset-x-[3.4%] inset-y-[1.65%] overflow-hidden rounded-[11.5%/5.6%] bg-white">
        <Image src={image.src} alt={image.alt} fill sizes={sizes} priority={priority} className="object-cover object-left-top" />
      </div>
    </div>
  );
}

export function BrowserFrame({ image, sizes, className, style, priority }: FrameProps) {
  return (
    <div style={style} className={cn("overflow-hidden rounded-[8px] bg-white", shadow, className)}>
      <div className="flex h-[clamp(9px,7%,18px)] items-center gap-[3px] bg-[#f1f1f1] px-[6px]" aria-hidden="true">
        {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
          <i key={color} className="size-[4px] rounded-full" style={{ background: color }} />
        ))}
      </div>
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} priority={priority} className="block h-auto w-full" />
    </div>
  );
}

export function PlainFrame({ image, sizes, className, style, priority }: FrameProps) {
  return (
    <div style={style} className={cn("overflow-hidden rounded-[10px] bg-surface", shadow, className)}>
      <Image src={image.src} alt={image.alt} width={image.width} height={image.height} sizes={sizes} priority={priority} className="block h-auto w-full" />
    </div>
  );
}
