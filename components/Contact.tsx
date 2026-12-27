import { CopyEmail } from "./CopyEmail";
import { Button } from "./ui/Button";
import { DotField } from "./ui/DotField";
import { Reveal, TextReveal } from "./ui/Reveal";
import { SocialLinks } from "./ui/SocialLinks";
import { mailto } from "@/data/personal";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-4 px-3 md:px-5">
      <div className="on-dark relative overflow-hidden rounded-[14px] px-5 py-24 text-center md:py-36 dark:border dark:border-line">
        <DotField />
        <div className="relative flex flex-col items-center">
          <TextReveal className="text-[clamp(3.25rem,10.5vw,9.5rem)] leading-[0.95]">Let’s Work Together.</TextReveal>
          <Reveal delay={0.15}>
            <p className="mx-auto mt-8 max-w-[34rem] text-[17px] leading-relaxed text-muted">
              I’m always excited about new ideas, interesting projects, and creative collaborations. Let’s create something meaningful together.
            </p>
          </Reveal>
          <Reveal delay={0.25} className="mt-10">
            <Button href={mailto} size="lg">
              Get In Touch
            </Button>
          </Reveal>
          <Reveal delay={0.35} className="mt-14 flex flex-col items-center gap-5">
            <CopyEmail />
            <SocialLinks className="justify-center" />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
