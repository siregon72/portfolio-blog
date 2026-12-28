import { PageHeading } from "@/components/PageHeading";
import { ProjectCard } from "@/components/ProjectCard";
import { getMessages, type Locale } from "@/lib/i18n";
import { getProjects } from "@/lib/projects";

export function ProjectsPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  return (
    <main className="mx-auto w-full max-w-6xl px-6 pb-15 pt-28 sm:px-10 sm:pb-28 sm:pt-40">
      <PageHeading title="Projects" description={t.projectsIntro} />
      <ul
        className="mt-12 grid gap-6 md:grid-cols-2"
        aria-label={t.projectList}
      >
        {getProjects(locale).map((project, index) => (
          <ProjectCard
            key={project.slug}
            project={project}
            locale={locale}
            delay={(index % 2) * 100}
          />
        ))}
      </ul>
    </main>
  );
}
