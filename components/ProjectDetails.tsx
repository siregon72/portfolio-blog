import { SonnelyOverview } from "@/components/SonnelyOverview";
import type { Locale } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { FitAIOverview } from "@/components/FitAIOverview";
import { ReverseEngineeringDetails } from "@/components/ReverseEngineeringDetails";
import { HqBranchVpnDetails } from "@/components/HqBranchVpnDetails";
import { IntrusionDetectionDetails } from "@/components/IntrusionDetectionDetails";

export function ProjectDetails({
  project,
  locale,
}: {
  project: Project;
  locale: Locale;
}) {
  if (project.caseStudy === "hq-branch-vpn") {
    return <HqBranchVpnDetails locale={locale} />;
  }

  if (project.caseStudy === "intrusion-detection") {
    return <IntrusionDetectionDetails locale={locale} />;
  }

  if (project.caseStudy === "2048-reverse-engineering") {
    return <ReverseEngineeringDetails locale={locale} />;
  }

  if (project.slug === "sonnely") {
    return (
      <div className="mt-20 space-y-24">
        <SonnelyOverview locale={locale} />
      </div>
    );
  }

  if (project.slug === "fitai") {
    return (
      <div className="mt-20">
        <FitAIOverview locale={locale} />
      </div>
    );
  }

  return null;
}
