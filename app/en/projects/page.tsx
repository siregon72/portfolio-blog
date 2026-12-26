import type { Metadata } from "next";
import { ProjectsPage } from "@/components/pages/ProjectsPage";
import { getMessages } from "@/lib/i18n";

export const metadata: Metadata = {
  title: "Projects",
  description: getMessages("en").projectsDescription,
};

export default function Projects() {
  return <ProjectsPage locale="en" />;
}
