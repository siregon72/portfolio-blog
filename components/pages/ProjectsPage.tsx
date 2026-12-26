import { ProjectCard } from "@/components/ProjectCard";
import { getMessages, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";

export function ProjectsPage({ locale }: { locale: Locale }) {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 pb-15 pt-28 sm:px-10 sm:pb-28 sm:pt-40">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
        Projects
      </h1>
      <ul
        className="mt-8 grid gap-6 md:grid-cols-2"
        aria-label={getMessages(locale).projectList}
      >
        {getProjects(locale).map((project) => (
          <ProjectCard key={project.slug} project={project} locale={locale} />
        ))}
      </ul>
    </main>
  );
}
