import type { Metadata } from "next";
import Image from "next/image";
import { Contact } from "@/components/Contact";
import { Reveal, TextReveal } from "@/components/ui/Reveal";
import { graphics } from "@/data/graphics";
import { personal } from "@/data/personal";
import { toolLogos } from "@/data/skills";
import { cn } from "@/lib/cn";

const description = `Sample graphics by ${personal.name}.`;

export const metadata: Metadata = {
  title: "Graphics",
  description,
  alternates: { canonical: "/graphics" },
  openGraph: { title: "Graphics", description, images: [graphics[0].images[0]].map(({ src, width, height, alt }) => ({ url: src, width, height, alt })) },
};

export default function GraphicsPage() {
  return (
    <>
      <div className="shell space-y-16 pb-20 pt-32 md:pt-40">
        <TextReveal as="h1" className="section-title">
          Graphics.
        </TextReveal>
        {graphics.map((set) => (
          <section key={set.title} aria-label={set.title}>
            <Reveal className="flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
              <h2 className="text-[1.75rem] leading-tight">{set.title}</h2>
              <div>
                <p className="eyebrow mb-3">Tools used</p>
                <ul className="flex flex-wrap gap-x-6 gap-y-3">
                  {set.tools.map((tool) => (
                    <li key={tool} className="flex items-center gap-2.5 text-[15px]">
                      {toolLogos[tool] && <Image src={toolLogos[tool]} alt="" width={40} height={40} className="size-10 rounded-full ring-1 ring-line" />}
                      {tool}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
            {/* Two large, then three. On phones an odd first image takes the full row, so no gap is left. */}
            <ul className="mt-8 grid grid-cols-2 gap-3 md:mt-10 md:grid-cols-6 md:gap-6">
              {set.images.map((image, index) => {
                const large = index % 5 < 2;
                return (
                  <li key={image.src} className={cn(index === 0 && set.images.length % 2 === 1 && "max-md:col-span-2", large ? "md:col-span-3" : "md:col-span-2")}>
                    <Reveal delay={(large ? index % 5 : (index % 5) - 2) * 0.06} className="group overflow-hidden rounded-[12px] bg-surface">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        priority={index < 2}
                        sizes={large ? "(min-width: 1280px) 36rem, (min-width: 768px) 47vw, 92vw" : "(min-width: 1280px) 24rem, (min-width: 768px) 31vw, 46vw"}
                        className="h-auto w-full transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]"
                      />
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
      <Contact />
    </>
  );
}
