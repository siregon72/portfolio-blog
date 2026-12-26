import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { getMessages, localePath, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";

export function FeaturedProjects({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeading title={t.projects} description={t.projectsIntro} />
        <Link
          href={localePath(locale, "/projects")}
          className="group inline-flex items-center gap-1.5 rounded-sm text-sm font-medium text-zinc-500 transition-colors outline-none hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-ring dark:text-zinc-400 dark:hover:text-zinc-50"
        >
          {t.allProjects}
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
      <ul className="mt-8 grid gap-6 md:grid-cols-2" aria-label={t.projectList}>
        {getProjects(locale)
          .slice(0, 2)
          .map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              locale={locale}
              heading="h3"
            />
          ))}
      </ul>
    </section>
  );
}
