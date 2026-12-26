import { SonnelyOverview } from "@/components/SonnelyOverview";
import { getMessages, type Locale } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { DetailSection } from "@/components/DetailSection";
import { FitAIOverview } from "@/components/FitAIOverview";
import { ReverseEngineeringDetails } from "@/components/ReverseEngineeringDetails";
import { HqBranchVpnDetails } from "@/components/HqBranchVpnDetails";
import { Troubleshooting } from "@/components/Troubleshooting";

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

  if (project.caseStudy === "2048-reverse-engineering") {
    return <ReverseEngineeringDetails locale={locale} />;
  }

  const { troubleshooting } = project;
  const t = getMessages(locale);
  const isFitAI = project.slug === "fitai";

  if (!isFitAI && !troubleshooting.length) {
    return null;
  }

  return (
    <div className="mt-20 space-y-24">
      {project.slug === "sonnely" && <SonnelyOverview locale={locale} />}
      {isFitAI && <FitAIOverview locale={locale} />}

      {troubleshooting.length > 0 && (
        <DetailSection
          id="troubleshooting-heading"
          label="Troubleshooting"
          title={t.troubleshooting}
        >
          <Troubleshooting cases={troubleshooting} locale={locale} />
        </DetailSection>
      )}
    </div>
  );
}
