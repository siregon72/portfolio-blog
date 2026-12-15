import { projects as projectData } from "@/lib/data/projects";
import type { Project } from "@/lib/types/project";

export const projects: readonly Project[] = [...projectData].sort(
  (first, second) =>
    Number(Boolean(second.featured)) - Number(Boolean(first.featured)),
);
export type { Project };

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
