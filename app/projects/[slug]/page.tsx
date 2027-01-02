import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Play } from "lucide-react";
import type { ReactNode } from "react";
import { CarouselGallery } from "@/components/CarouselGallery";
import { ProjectCoverArt } from "@/components/ProjectCoverArt";
import { VideoPlayer } from "@/components/VideoPlayer";
import { Button } from "@/components/ui/Button";
import { Reveal, TextReveal } from "@/components/ui/Reveal";
import { personal } from "@/data/personal";
import { getNextProject, getProject, projects } from "@/data/projects";
import { cn } from "@/lib/cn";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  const image = project.cover.images[0];
  return {
    title: project.title,
    description: project.description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.title, description: project.description, images: [{ url: image.src, width: image.width, height: image.height, alt: image.alt }] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const project = getProject((await params).slug);
  if (!project) notFound();
  const next = getNextProject(project.slug);
  const ask = `mailto:${personal.email}?subject=${encodeURIComponent(`About ${project.title}`)}`;
  const facts = [
    ["Role", project.role],
    ["Category", project.category],
    ["Year", project.year ?? "To be added"],
    ["Tools", project.tools.join(", ") || "To be added"],
  ];

  const hasVideo = project.gallery.some((item) => item.video);
  const allReels = project.gallery.every((item) => item.video && item.height > item.width);

  const action = (
    <div className="mt-10 flex justify-center">
      {project.liveUrl ? (
        <Button href={project.liveUrl} size="lg">
          {project.liveLabel ?? "Visit the live project"}
        </Button>
      ) : (
        <Button href={ask} size="lg">
          Ask about this project
        </Button>
      )}
    </div>
  );

  const gallery = (
    <section id="gallery" aria-label={hasVideo ? "Videos" : "Gallery"} className="scroll-mt-20 py-16 md:py-24">
      <div className={cn("gap-6", project.gallery.length === 1 ? "mx-auto max-w-[52rem]" : allReels ? "columns-2 lg:columns-3" : "columns-1 sm:columns-2")}>
        {project.gallery.map((image) => {
          const single = project.gallery.length === 1;
          const portrait = image.height > image.width;
          return (
            <Reveal key={image.src} className={cn("mb-6 break-inside-avoid", single && portrait && "mx-auto max-w-[27rem]")}>
              <div className={cn("overflow-hidden rounded-[12px] border border-line bg-[#f4f4f4]", image.src.endsWith(".png") && "grid place-items-center py-14")}>
                {image.video ? (
                  <VideoPlayer image={image} src={image.video} />
                ) : (
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes={single ? "(min-width: 768px) 52rem, 92vw" : "(min-width: 640px) 36rem, 92vw"}
                    className={image.src.endsWith(".png") ? "h-auto w-2/5" : "h-auto w-full"}
                  />
                )}
              </div>
            </Reveal>
          );
        })}
      </div>
      {action}
    </section>
  );

  return (
    <article className="pt-28 md:pt-36">
      <header className="shell">
        <Link href="/#work" className="group inline-flex min-h-11 items-center gap-2 text-sm text-muted transition-colors hover:text-fg">
          <ArrowLeft size={15} strokeWidth={1.75} aria-hidden className="transition-transform duration-300 group-hover:-translate-x-1" />
          My Lab
        </Link>
        <div className="mt-6 grid items-end gap-8 md:grid-cols-[1.7fr_1fr] md:gap-16">
          <TextReveal as="h1" className="text-[clamp(3rem,8vw,7rem)] leading-[0.95]">
            {project.title}
          </TextReveal>
          <p className="max-w-[24rem] text-[17px] leading-relaxed text-muted md:pb-2">{project.description}</p>
        </div>
      </header>

      <Reveal className="mt-12 px-3 md:mt-16 md:px-5">
        <div className="group relative h-[clamp(22rem,58vw,46rem)] overflow-hidden rounded-[14px]">
          <ProjectCoverArt cover={project.cover} sizes="100vw" priority />
          {hasVideo && (
            <a href="#gallery" className="absolute bottom-4 left-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-medium text-black shadow-lg transition-transform duration-300 ease-out-expo hover:scale-[1.03] md:bottom-6 md:left-6">
              <Play size={14} strokeWidth={1.75} fill="currentColor" aria-hidden />
              {project.gallery.length > 1 ? "Watch the videos" : "Watch the video"}
            </a>
          )}
        </div>
      </Reveal>

      <div className="shell">
        <dl className="grid grid-cols-2 gap-x-8 border-b border-line py-8 md:grid-cols-4">
          {facts.map(([label, value]) => (
            <div key={label} className="py-3">
              <dt className="eyebrow">{label}</dt>
              <dd className="mt-1.5 text-[15px] leading-relaxed">{value}</dd>
            </div>
          ))}
        </dl>

        {hasVideo && gallery}
      </div>

      {project.carousel && (
        <section id="gallery" aria-label="Gallery" className="scroll-mt-20 pt-12 md:pt-16">
          <CarouselGallery title="Instagram covers" images={project.gallery} tools={project.tools} />
          {action}
        </section>
      )}

      <div className={cn("shell", project.carousel && "pb-16 md:pb-24")}>
        <Section title="Overview">
          <p className="font-serif text-[clamp(1.6rem,2.8vw,2.25rem)] leading-[1.25] tracking-tight">{project.overview}</p>
          {project.results && (
            <dl className="mt-12 grid gap-8 sm:grid-cols-3">
              {project.results.map((result) => (
                <div key={result.label} className="flex flex-col-reverse justify-end">
                  <dt className="mt-1 text-sm text-muted">{result.label}</dt>
                  <dd className="font-serif text-6xl leading-none tracking-tight">{result.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </Section>

        {project.background && (
          <Section title="Background">
            <p className="max-w-[40rem] text-[17px] leading-[1.7] text-muted">{project.background}</p>
          </Section>
        )}

        {project.process && (
          <Section title="Process">
            <ol className="border-t border-line">
              {project.process.map((step, index) => (
                <li key={step} className="grid grid-cols-[2.5rem_1fr] border-b border-line py-5 text-[17px] leading-relaxed">
                  <span className="font-serif text-xl text-muted">{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </Section>
        )}

        {project.challenges.length > 0 && (
          <Section title="Challenges and solutions">
            {project.challenges.map((item) => (
              <dl key={item.challenge} className="grid gap-8 sm:grid-cols-2 sm:gap-12">
                <div>
                  <dt className="eyebrow">Challenge</dt>
                  <dd className="mt-3 text-[17px] leading-relaxed text-muted">{item.challenge}</dd>
                </div>
                <div>
                  <dt className="eyebrow">Solution</dt>
                  <dd className="mt-3 text-[17px] leading-relaxed">{item.solution}</dd>
                </div>
              </dl>
            ))}
          </Section>
        )}

        {!hasVideo && !project.carousel && gallery}
      </div>

      <Link href={`/projects/${next.slug}`} className="on-dark group mx-3 block overflow-hidden rounded-[14px] md:mx-5 dark:border dark:border-line">
        <div className="grid md:grid-cols-2">
          <div className="flex flex-col justify-between gap-16 p-7 md:p-14">
            <p className="text-sm text-muted">Next project</p>
            <div className="flex items-end justify-between gap-6">
              <p className="font-serif text-[clamp(2.25rem,5vw,4.5rem)] leading-none tracking-tight">{next.title}</p>
              <ArrowRight size={34} strokeWidth={1.25} aria-hidden className="mb-1 shrink-0 transition-transform duration-500 ease-out-expo group-hover:translate-x-3" />
            </div>
          </div>
          <div className="relative h-64 md:h-[26rem]">
            <ProjectCoverArt cover={next.cover} sizes="(min-width: 768px) 50vw, 100vw" />
          </div>
        </div>
      </Link>
    </article>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 pt-16 md:grid-cols-[1fr_2.4fr] md:gap-12 md:pt-24">
      <h2 className="text-[1.75rem] leading-tight">{title}</h2>
      <Reveal>{children}</Reveal>
    </section>
  );
}
