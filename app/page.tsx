import { About } from "@/components/About";
import { Clients } from "@/components/Clients";
import { Contact } from "@/components/Contact";
import { Experience } from "@/components/Experience";
import { FeedSamples } from "@/components/FeedSamples";
import { Hero } from "@/components/Hero";
import { ProjectGallery } from "@/components/ProjectGallery";
import { Skills } from "@/components/Skills";

export default function HomePage() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <ProjectGallery />
      <FeedSamples />
      <Skills />
      <Clients />
      <Contact />
    </>
  );
}
