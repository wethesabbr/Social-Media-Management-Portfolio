import { Timeline } from "./Timeline";
import { Button } from "./ui/Button";
import { DotField } from "./ui/DotField";
import { Reveal, TextReveal } from "./ui/Reveal";

export function Experience() {
  return (
    <section id="experience" className="on-dark relative py-24 md:py-36">
      <DotField />
      <div className="shell relative grid gap-14 md:grid-cols-[1fr_1.45fr] md:gap-20">
        <div className="md:sticky md:top-28 md:self-start">
          <TextReveal className="section-title">Where I’ve Been.</TextReveal>
          <Reveal className="mt-6 -ml-3" delay={0.1}>
            <Button href="/about#leadership" variant="text">
              Leadership and education
            </Button>
          </Reveal>
        </div>
        <Timeline />
      </div>
    </section>
  );
}
