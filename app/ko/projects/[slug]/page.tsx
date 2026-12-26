import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProjectDetailPage } from "@/components/pages/ProjectDetailPage";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/ko/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug, "ko");

  if (!project) {
    notFound();
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/ko/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug, "ko");

  if (!project) {
    notFound();
  }

  return <ProjectDetailPage project={project} locale="ko" />;
}
