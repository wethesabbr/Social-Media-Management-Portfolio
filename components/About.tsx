import Image from "next/image";
import { UserRound } from "lucide-react";
import { Portrait } from "./Portrait";
import { Button } from "./ui/Button";
import { Reveal, TextReveal } from "./ui/Reveal";
import { RichText } from "./ui/RichText";
import { personal } from "@/data/personal";

export function About() {
  const facts = [
    { label: "Location", value: personal.location },
    { label: "Title", value: personal.title },
    { label: "Specialties", value: personal.specialties.join(", ") },
    { label: "Availability", value: personal.availability },
  ];

  return (
    <section id="about" className="shell py-24 md:py-36">
      <div className="grid items-center gap-14 md:grid-cols-[1.15fr_1fr] md:gap-20">
        <div>
          <TextReveal className="section-title">Meet Me.</TextReveal>
          <div className="mt-8 max-w-[34rem] space-y-5 text-[17px] leading-[1.7] text-muted">
            {personal.bio.map((paragraph) => (
              <RichText key={paragraph} text={paragraph} />
            ))}
          </div>
          <Reveal className="mt-8 max-w-[30rem]">
            <p className="font-serif text-2xl leading-snug tracking-tight md:text-[1.75rem]">{personal.philosophy}</p>
          </Reveal>
          <Reveal className="mt-9" delay={0.1}>
            <Button href="/about" icon={UserRound}>
              More About Me
            </Button>
          </Reveal>
        </div>

        <Reveal>
          <Portrait
            detail={
              <Image src="/projects/paz/logo.jpg" alt="" width={120} height={120} className="size-20 rounded-[10px] shadow-[0_16px_36px_-14px_rgba(0,0,0,0.4)] md:size-28" />
            }
          />
        </Reveal>
      </div>

      <dl className="mt-20 grid gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
        {facts.map((fact, index) => (
          <Reveal key={fact.label} delay={index * 0.07} className="border-b border-line py-6 lg:border-b-0">
            <dt className="eyebrow">{fact.label}</dt>
            <dd className="mt-2 text-[15px] leading-relaxed">{fact.value}</dd>
          </Reveal>
        ))}
      </dl>
    </section>
  );
}
