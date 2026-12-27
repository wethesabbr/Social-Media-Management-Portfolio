import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ProjectCoverArt } from "./ProjectCoverArt";
import { Tilt } from "./ui/Tilt";
import type { Project } from "@/data/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Link href={`/projects/${project.slug}`} className="group block rounded-[12px]">
      <Tilt amount={3}>
        <div className="relative h-[clamp(17rem,74vw,24rem)] overflow-hidden rounded-[12px] sm:h-[20rem] lg:h-[clamp(20rem,29vw,26rem)]">
          <ProjectCoverArt cover={project.cover} sizes="(min-width: 1024px) 44rem, (min-width: 640px) 50vw, 100vw" />
          <span className="absolute left-4 top-4 rounded-full bg-bg px-3.5 py-1.5 text-xs font-medium text-fg transition duration-500 ease-out-expo [@media(hover:hover)]:-translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100 group-focus-visible:translate-y-0! group-focus-visible:opacity-100!">
            {project.category}
          </span>
        </div>
      </Tilt>
      <div className="mt-4 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h3 className="font-sans text-[15px] font-medium tracking-normal">{project.title}</h3>
          <div className="mt-1 grid text-[13px] leading-relaxed text-muted [&>*]:[grid-area:1/1]">
            <p className="hidden transition duration-500 ease-out-expo group-hover:-translate-y-2 group-hover:opacity-0 group-focus-visible:opacity-0 [@media(hover:hover)]:block">
              {[project.category, project.year].filter(Boolean).join(" · ")}
            </p>
            <p className="transition duration-500 ease-out-expo group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100">
              {project.description}
            </p>
          </div>
        </div>
        <span className="relative mt-0.5 grid size-9 shrink-0 place-items-center overflow-hidden rounded-full border border-line transition-colors duration-300 group-hover:border-button group-hover:bg-button group-hover:text-button-text">
          <ArrowUpRight size={15} strokeWidth={1.75} aria-hidden className="transition-transform duration-500 ease-out-expo group-hover:rotate-45" />
        </span>
      </div>
    </Link>
  );
}
