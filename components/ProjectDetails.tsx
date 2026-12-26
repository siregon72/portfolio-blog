import { SonnelyOverview } from "@/components/SonnelyOverview";
import type { Project } from "@/lib/projects";
import { DetailSection } from "@/components/DetailSection";
import { FitAIOverview } from "@/components/FitAIOverview";
import { ReverseEngineeringDetails } from "@/components/ReverseEngineeringDetails";
import { HqBranchVpnDetails } from "@/components/HqBranchVpnDetails";
import { Troubleshooting } from "@/components/Troubleshooting";

export function ProjectDetails({ project }: { project: Project }) {
  if (project.caseStudy === "hq-branch-vpn") {
    return <HqBranchVpnDetails />;
  }

  if (project.caseStudy === "2048-reverse-engineering") {
    return <ReverseEngineeringDetails />;
  }

  const { contributions, troubleshooting } = project;
  const isFitAI = project.slug === "fitai";

  if (!isFitAI && !contributions.length && !troubleshooting.length) {
    return null;
  }

  return (
    <div className="mt-20 space-y-24">
      {project.slug === "sonnely" && <SonnelyOverview />}
      {isFitAI && <FitAIOverview />}

      {contributions.length > 0 && (
        <DetailSection
          id="contribution-heading"
          label="What I did"
          title="주요 기여"
        >
          <DetailList items={contributions} />
        </DetailSection>
      )}

      {troubleshooting.length > 0 && (
        <DetailSection
          id="troubleshooting-heading"
          label="Troubleshooting"
          title="문제 해결 과정"
        >
          <Troubleshooting cases={troubleshooting} />
        </DetailSection>
      )}
    </div>
  );
}

function DetailList({ items }: { items: readonly string[] }) {
  return (
    <ul className="mt-8 list-disc space-y-4 pl-5 leading-7 text-zinc-700 marker:text-zinc-500 dark:text-zinc-300 dark:marker:text-zinc-400">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
