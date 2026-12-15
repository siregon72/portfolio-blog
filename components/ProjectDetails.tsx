import Image from "next/image";
import { ProjectScreenshot } from "@/components/ProjectScreenshot";
import type { Project } from "@/lib/projects";
import { DetailSection } from "@/components/DetailSection";
import { FitAIOverview } from "@/components/FitAIOverview";
import { ReverseEngineeringDetails } from "@/components/ReverseEngineeringDetails";
import { Troubleshooting } from "@/components/Troubleshooting";

export function ProjectDetails({ project }: { project: Project }) {
  if (project.caseStudy === "2048-reverse-engineering") {
    return <ReverseEngineeringDetails />;
  }

  const { contributions, learnings = [], troubleshooting } = project;
  const isFitAI = project.slug === "fitai";

  if (
    !isFitAI &&
    !contributions.length &&
    !learnings.length &&
    !troubleshooting.length
  ) {
    return null;
  }

  return (
    <div className="mt-20 space-y-24">
      {project.slug === "sonnely" && (
        <DetailSection
          id="overview-heading"
          label="Overview"
          title="Loop에서 Sonnely로"
        >
          <div className="my-8 grid items-center gap-6 sm:grid-cols-[1fr_2fr]">
            <Image
              src="/projects/sonnely/logo.png"
              alt="Sonnely 로고"
              width={568}
              height={296}
              className="w-full rounded-xl"
            />
            <p className="leading-7 text-zinc-700 dark:text-zinc-300">
              처음에는 국내 인디 음악을 올리고 차트를 공유하는 플랫폼 Loop를
              만들었습니다. 이후 기존 스트리밍 서비스의 음악을 데스크톱에서 듣는
              앱으로 방향을 바꿨습니다. Spotify 개발 모드에서는 사용자가 5명으로
              제한돼 Apple MusicKit을 선택했고, 상표권 충돌을 피하기 위해 이름을
              Sonnely로 바꿨습니다.
            </p>
          </div>
          <ProjectScreenshot
            src="/projects/sonnely/home.png"
            alt="왼쪽에 탐색 메뉴가 있고 오른쪽에 추천 음악이 표시된 Sonnely 홈 화면"
            caption="Apple Music 추천 음악과 보관함을 탐색하는 홈 화면"
            width={2824}
            height={1800}
            fullWidth
          />
        </DetailSection>
      )}
      {isFitAI && <FitAIOverview />}

      {contributions.length > 0 && (
        <DetailSection
          id="contribution-heading"
          label="What I did"
          title={
            project.category === "subproject"
              ? "주요 기능 및 구현"
              : "주요 기여"
          }
        >
          <DetailList items={contributions} />
        </DetailSection>
      )}

      {learnings.length > 0 && (
        <DetailSection
          id="learnings-heading"
          label="What I learned"
          title="배운 점"
        >
          <DetailList items={learnings} />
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
