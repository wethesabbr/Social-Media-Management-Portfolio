import Image from "next/image";
import type { CSSProperties } from "react";
import { BrowserFrame, PhoneFrame, PlainFrame } from "./ui/Frames";
import type { ProjectCover, SiteImage } from "@/data/types";

type PieceStyle = CSSProperties & Partial<Record<"--x" | "--y" | "--r" | "--hx" | "--hy" | "--hr", string>>;

const at = (left: string, top: string, width: string, r: number, hx: string, hy: string, hr: number): PieceStyle => ({
  position: "absolute",
  left,
  top,
  width,
  "--x": "-50%",
  "--y": "-50%",
  "--r": `${r}deg`,
  "--hx": `calc(-50% + ${hx})`,
  "--hy": `calc(-50% + ${hy})`,
  "--hr": `${hr}deg`,
});

/** Phone widths follow the height of the cover, so they stay whole in wide and narrow cards. */
const phoneSets: Record<number, PieceStyle[]> = {
  1: [at("50%", "62%", "clamp(110px,46cqh,40cqw)", -6, "0%", "-4%", 0)],
  2: [
    at("36%", "60%", "clamp(100px,42cqh,32cqw)", -8, "-6%", "-2%", -11),
    at("64%", "68%", "clamp(100px,42cqh,32cqw)", 6, "6%", "-5%", 9),
  ],
  3: [
    at("22%", "66%", "clamp(90px,38cqh,27cqw)", -9, "-6%", "-2%", -13),
    at("78%", "66%", "clamp(90px,38cqh,27cqw)", 9, "6%", "-2%", 13),
    at("50%", "58%", "clamp(96px,42cqh,30cqw)", 0, "0%", "-4%", 0),
  ],
};
const spreadSets: Record<number, PieceStyle[]> = {
  2: [
    at("34%", "56%", "clamp(120px,62cqh,40cqw)", -7, "-7%", "-2%", -10),
    at("66%", "58%", "clamp(120px,62cqh,40cqw)", 5, "7%", "-3%", 8),
  ],
  3: [
    at("23%", "44%", "clamp(110px,52cqh,34cqw)", -9, "-8%", "-3%", -13),
    at("78%", "50%", "clamp(110px,56cqh,36cqw)", 8, "8%", "-3%", 12),
    at("51%", "60%", "clamp(130px,74cqh,46cqw)", -2, "0%", "-4%", 1),
  ],
};

/** Portrait pictures are narrowed, so a stack of mixed shapes looks balanced. */
const fit = (image: SiteImage): string | undefined => (image.height / image.width > 1.4 ? "[max-width:30cqw]" : undefined);

export function ProjectCoverArt({ cover, sizes, priority }: { cover: ProjectCover; sizes: string; priority?: boolean }) {
  const { layout, images } = cover;
  const count = Math.min(images.length, 3);
  const pieceSizes = "(min-width: 768px) 25rem, 45vw";

  return (
    <div className="absolute inset-0 overflow-hidden [container-type:size]" style={{ background: cover.background }}>
      {layout === "full" && (
        <Image
          src={images[0].src}
          alt={images[0].alt}
          fill
          sizes={sizes}
          priority={priority}
          style={{ objectPosition: cover.position }}
          className="object-cover transition-transform duration-[1.1s] ease-out-expo group-hover:scale-[1.05] group-hover:-rotate-1"
        />
      )}
      {layout === "phones" &&
        images.slice(0, 3).map((image, index) => (
          <PhoneFrame key={image.src} image={image} sizes={pieceSizes} priority={priority} className="piece" style={phoneSets[count][index]} />
        ))}
      {layout === "spread" &&
        images.slice(0, 3).map((image, index) => (
          <PlainFrame
            key={image.src}
            image={image}
            sizes={pieceSizes}
            priority={priority}
            className={`piece ${fit(image) ?? ""}`}
            style={spreadSets[count === 3 ? 3 : 2][index]}
          />
        ))}
      {layout === "browser" && (
        <>
          <BrowserFrame image={images[0]} sizes={sizes} priority={priority} className="piece" style={at("54%", "57%", "clamp(220px,118cqh,78cqw)", 3, "2%", "-2%", 1)} />
          {images[1] && (
            <PlainFrame image={images[1]} sizes={pieceSizes} priority={priority} className="piece" style={at("16%", "62%", "clamp(80px,38cqh,24cqw)", -8, "-6%", "-4%", -12)} />
          )}
        </>
      )}
    </div>
  );
}
