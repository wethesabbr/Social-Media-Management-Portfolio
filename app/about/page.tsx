import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Contact } from "@/components/Contact";
import { PageIndex } from "@/components/PageIndex";
import { Portrait } from "@/components/Portrait";
import { ToolList } from "@/components/Skills";
import { Timeline } from "@/components/Timeline";
import { Reveal, TextReveal } from "@/components/ui/Reveal";
import { RichText } from "@/components/ui/RichText";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { personal } from "@/data/personal";

export const metadata: Metadata = {
  title: "About",
  description: personal.bio[0].replaceAll("**", ""),
  alternates: { canonical: "/about" },
};

const chapters = [
  { id: "experience", label: "Experience" },
  { id: "leadership", label: "Leadership" },
  { id: "education", label: "Education" },
  { id: "certifications", label: "Certifications" },
  { id: "process", label: "Process" },
  { id: "tools", label: "Tools" },
];

export default function AboutPage() {
  const { certifications, education, leadership, process } = personal;
  return (
    <>
      <section className="shell grid items-center gap-14 pb-20 pt-32 md:grid-cols-[1.25fr_1fr] md:gap-20 md:pt-40">
        <div>
          <TextReveal as="h1" className="section-title">
            Meet Me.
          </TextReveal>
          <div className="mt-8 max-w-[36rem] space-y-5 text-[17px] leading-[1.7] text-muted md:text-lg">
            {[...personal.bio, personal.philosophy].map((paragraph) => (
              <RichText key={paragraph} text={paragraph} />
            ))}
          </div>
          <Reveal className="mt-9">
            <p className="mb-3 text-sm">Let’s connect</p>
            <SocialLinks />
          </Reveal>
        </div>
        <Reveal>
          <Portrait priority />
        </Reveal>
      </section>

      <div className="shell grid gap-12 border-line pb-28 pt-10 lg:grid-cols-[11rem_1fr] lg:gap-20">
        <PageIndex chapters={chapters} />
        <div className="space-y-28">
          <Chapter id="experience" title="Where I’ve been.">
            <Timeline />
          </Chapter>

          <Chapter id="leadership" title="Leadership.">
            <ul className="border-t border-line">
              {leadership.map((item) => (
                <li key={item.title} className="border-b border-line">
                  <Reveal className="grid gap-x-10 gap-y-2 py-6 sm:grid-cols-2">
                    <div>
                      <h3 className="text-[1.5rem] leading-tight">{item.title}</h3>
                      {item.organization && <p className="mt-1 text-[13px] text-muted">{item.organization}</p>}
                    </div>
                    <p className="text-[15px] leading-relaxed text-muted">{item.description}</p>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Chapter>

          <Chapter id="education" title={`${education.school}.`}>
            <dl className="border-t border-line text-[15px]">
              {[
                ["Degree", education.degree],
                ["Year", education.year],
                ["Location", education.location],
                ["Coursework", education.coursework.join(", ")],
              ].map(([label, value]) => (
                <Reveal key={label} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[9rem_1fr]">
                  <dt className="text-muted">{label}</dt>
                  <dd className="leading-relaxed">{value}</dd>
                </Reveal>
              ))}
            </dl>
          </Chapter>

          <Chapter id="certifications" title="Certifications.">
            <ul className="border-t border-line text-[15px]">
              {certifications.map((item) => (
                <li key={item.title} className="border-b border-line">
                  <Reveal className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-5">
                    <span>{item.title}</span>
                    <span className="text-muted">{[item.issuer, item.year].filter(Boolean).join(" · ")}</span>
                  </Reveal>
                </li>
              ))}
            </ul>
          </Chapter>

          <Chapter id="process" title="How I work.">
            <ol className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
              {process.map((step, index) => (
                <li key={step.title}>
                  <Reveal delay={(index % 2) * 0.08}>
                    <span className="font-serif text-2xl text-muted">{index + 1}</span>
                    <h3 className="mt-2 text-[1.75rem] leading-tight">{step.title}</h3>
                    <p className="mt-3 text-[15px] leading-relaxed text-muted">{step.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </Chapter>

          <Chapter id="tools" title="What I work with.">
            <ToolList />
          </Chapter>
        </div>
      </div>

      <Contact />
    </>
  );
}

function Chapter({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-28">
      <TextReveal className="mb-10 text-[clamp(2.25rem,4vw,3.25rem)] leading-none">{title}</TextReveal>
      {children}
    </section>
  );
}
