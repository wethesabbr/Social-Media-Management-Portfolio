import Image from "next/image";
import { Reveal, TextReveal } from "./ui/Reveal";
import { services, toolGroups, toolLogos } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="shell py-24 md:py-36">
      <TextReveal className="section-title">What I Do.</TextReveal>

      <ul className="group/list mt-12 border-t border-line">
        {services.map((service) => (
          <li key={service.title} className="border-b border-line transition-opacity duration-500 [@media(hover:hover)]:group-hover/list:opacity-35 [@media(hover:hover)]:hover:opacity-100!">
            <Reveal className="group grid items-baseline gap-x-10 gap-y-2 py-7 md:grid-cols-[1.3fr_1fr] md:py-9">
              <h3 className="text-[clamp(1.9rem,4.2vw,3.25rem)] leading-tight transition-transform duration-700 ease-out-expo group-hover:md:translate-x-4">
                {service.title}
              </h3>
              <p className="max-w-[26rem] text-[15px] leading-relaxed text-muted">{service.description}</p>
            </Reveal>
          </li>
        ))}
      </ul>

      <ToolList className="mt-16" />
    </section>
  );
}

export function ToolList({ className = "" }: { className?: string }) {
  return (
    <dl className={`grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 ${className}`}>
      {toolGroups.map((group, index) => (
        <Reveal key={group.title} delay={(index % 3) * 0.06}>
          <dt className="eyebrow">{group.title}</dt>
          <dd className="mt-4">
            <ul className="flex flex-wrap items-center gap-3">
              {group.tools.map((tool) => (
                <li key={tool} title={tool}>
                  {toolLogos[tool] ? (
                    <Image
                      src={toolLogos[tool]}
                      alt={tool}
                      width={56}
                      height={56}
                      className="size-14 rounded-full ring-1 ring-line transition-transform duration-500 ease-out-expo hover:-translate-y-1"
                    />
                  ) : (
                    tool
                  )}
                </li>
              ))}
            </ul>
          </dd>
        </Reveal>
      ))}
    </dl>
  );
}
