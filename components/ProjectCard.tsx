import Link from "next/link";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Reveal } from "@/components/Reveal";
import { TechnologyBadges } from "@/components/TechnologyBadges";
import { getMessages, localePath, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/projects";

export function ProjectCard({
  project,
  locale,
  delay,
}: {
  project: Project;
  locale: Locale;
  delay: number;
}) {
  return (
    <Reveal as="li" delay={delay}>
      <Link
        href={localePath(locale, `/projects/${project.slug}`)}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 outline-none transition-[translate,box-shadow,border-color] duration-300 ease-out hover:border-zinc-400 hover:shadow-lg hover:shadow-zinc-950/10 motion-safe:hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-ring dark:border-zinc-800 dark:bg-card dark:hover:border-zinc-600"
      >
        <ProjectVisual
          image={project.image}
          alt=""
          locale={locale}
          unoptimized={project.imageUnoptimized}
          sizes="(min-width: 1152px) 524px, (min-width: 768px) 50vw, calc(100vw - 48px)"
          className="border-0 border-b [&_img]:transition-[scale] [&_img]:duration-500 [&_img]:ease-out motion-safe:group-hover:[&_img]:scale-[1.03]"
        />
        <div className="flex flex-1 flex-col p-6">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {project.year}
            {project.openSource && ` · ${getMessages(locale).openSource}`}
          </p>
          <h2 className="mt-2 text-xl font-semibold tracking-tight break-keep text-zinc-950 dark:text-zinc-50">
            {project.title}
          </h2>
          <p className="mt-3 mb-5 text-sm leading-6 break-keep text-zinc-500 dark:text-zinc-400">
            {project.summary}
          </p>
          <TechnologyBadges
            technologies={project.technologies}
            locale={locale}
            compact
            className="mt-auto gap-1.5"
          />
        </div>
      </Link>
    </Reveal>
  );
}
