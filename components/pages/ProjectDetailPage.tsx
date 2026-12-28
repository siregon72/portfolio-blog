import { OpenSourceBadge } from "@/components/OpenSourceBadge";
import { TechnologyIcon } from "@/components/TechnologyIcon";
import { getTechnology } from "@/lib/technologies";
import { ExternalLink } from "@/components/ExternalLink";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ProjectDetails } from "@/components/ProjectDetails";
import { ProjectVisual } from "@/components/ProjectVisual";
import { TechnologyBadges } from "@/components/TechnologyBadges";
import { getMessages, localePath, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { cn } from "@/lib/utils";

export function ProjectDetailPage({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  return (
    <main className="mx-auto w-full max-w-6xl px-6 pb-24 pt-28 sm:px-10 sm:pb-32 sm:pt-36">
      <Link
        href={localePath(locale, "/projects")}
        className="group inline-flex items-center gap-2 rounded-sm text-sm text-zinc-500 outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring dark:text-zinc-400"
      >
        <ArrowLeft
          aria-hidden="true"
          className="size-4 transition-transform group-hover:-translate-x-1"
        />
        {getMessages(locale).allProjects}
      </Link>

      <header className="rise mt-12 grid gap-8 sm:grid-cols-[1fr_0.45fr] sm:items-end">
        <div>
          <div className="flex items-center gap-3 text-sm text-zinc-500 dark:text-zinc-400">
            <span>{project.englishTitle}</span>
            <span
              aria-hidden="true"
              className="size-1 rounded-full bg-zinc-300 dark:bg-zinc-700"
            />
            <span>{project.year}</span>
          </div>
          <h1
            className={cn(
              "mt-5 font-semibold tracking-[-0.055em] break-keep text-zinc-950 dark:text-zinc-50",
              project.caseStudy
                ? "text-3xl leading-tight sm:text-5xl lg:text-6xl"
                : "text-5xl sm:text-7xl",
            )}
          >
            {project.title}
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            {project.description}
          </p>
          {(project.openSource || project.links) && (
            <div className="mt-5 flex flex-wrap items-center gap-5 text-sm font-medium">
              {project.openSource && (
                <ExternalLink
                  href={project.openSource.githubUrl}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 transition-colors hover:bg-zinc-100 focus-visible:ring-2 focus-visible:ring-ring dark:border-zinc-700 dark:hover:bg-zinc-800"
                >
                  <TechnologyIcon
                    technology={getTechnology("GitHub")}
                    size={18}
                  />
                  GitHub · {project.openSource.license}
                </ExternalLink>
              )}
              {project.links?.map(({ href, label }) => (
                <ExternalLink
                  key={href}
                  href={href}
                  className="underline underline-offset-4"
                >
                  {label}
                </ExternalLink>
              ))}
            </div>
          )}
          <TechnologyBadges
            technologies={project.technologies}
            locale={locale}
            className="mt-6"
          />
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:justify-self-end">
          {project.openSource && <OpenSourceBadge locale={locale} />}
          <span className="w-fit rounded-full border border-zinc-200 px-4 py-2 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
            {project.status}
          </span>
        </div>
      </header>

      {!project.caseStudy && (
        <ProjectVisual
          image={project.image}
          alt={project.imageAlt}
          locale={locale}
          unoptimized={project.imageUnoptimized}
          aspectRatio={project.imageAspectRatio}
          className={cn(
            "rise mt-12 [--delay:120ms] sm:mt-16",
            project.imageAspectRatio
              ? "rounded-xl"
              : "rounded-[2rem] sm:rounded-[2.5rem]",
          )}
        />
      )}

      <ProjectDetails project={project} locale={locale} />
    </main>
  );
}
