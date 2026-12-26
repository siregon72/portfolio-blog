import { projects as projectData } from "@/lib/data/projects";
import { projectTranslations } from "@/lib/data/projects.en";
import type { Locale } from "@/lib/i18n";
import type { Project } from "@/lib/types/project";

export const projects: readonly Project[] = [...projectData].sort(
  (first, second) =>
    Number(Boolean(second.featured)) - Number(Boolean(first.featured)),
);
export type { Project };

const projectsByLocale: Record<Locale, readonly Project[]> = {
  ko: projects,
  en: projects.map((project) => ({
    ...project,
    ...projectTranslations[project.slug],
  })),
};

export function getProjects(locale: Locale): readonly Project[] {
  return projectsByLocale[locale];
}

export function getProject(
  slug: string,
  locale: Locale = "ko",
): Project | undefined {
  return getProjects(locale).find((project) => project.slug === slug);
}
