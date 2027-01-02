import type { Metadata } from "next";
import { Contact } from "@/components/Contact";
import { GraphicsCarousel } from "@/components/GraphicsCarousel";
import { graphics } from "@/data/graphics";
import { personal } from "@/data/personal";

const description = `Sample graphics by ${personal.name}.`;
const [{ src, width, height, alt }] = graphics;

export const metadata: Metadata = {
  title: "Graphics",
  description,
  alternates: { canonical: "/graphics" },
  openGraph: { title: "Graphics", description, images: [{ url: src, width, height, alt }] },
};

export default function GraphicsPage() {
  return (
    <>
      <div className="pb-20 pt-32 md:pt-40">
        <GraphicsCarousel />
      </div>
      <Contact />
    </>
  );
}
