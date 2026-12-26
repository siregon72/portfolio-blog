import Link from "next/link";
import { ProjectVisual } from "@/components/ProjectVisual";
import { TechnologyBadges } from "@/components/TechnologyBadges";
import { getMessages, localePath, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/projects";

export function ProjectCard({
  project,
  locale,
  heading: Heading = "h2",
}: {
  project: Project;
  locale: Locale;
  heading?: "h2" | "h3";
}) {
  return (
    <li>
      <Link
        href={localePath(locale, `/projects/${project.slug}`)}
        className="group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-200 outline-none transition-colors hover:border-zinc-400 focus-visible:ring-2 focus-visible:ring-ring dark:border-zinc-800 dark:hover:border-zinc-600"
      >
        <ProjectVisual
          image={project.image}
          alt=""
          locale={locale}
          unoptimized={project.imageUnoptimized}
          sizes="(min-width: 1280px) 590px, (min-width: 768px) 50vw, calc(100vw - 48px)"
          className="border-0 border-b"
        />
        <div className="flex flex-1 flex-col p-6">
          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {project.year}
            {project.openSource && ` · ${getMessages(locale).openSource}`}
          </p>
          <Heading className="mt-2 text-xl font-semibold tracking-tight break-keep text-zinc-950 dark:text-zinc-50">
            {project.title}
          </Heading>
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
    </li>
  );
}
