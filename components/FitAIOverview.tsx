import { ArrowRight } from "lucide-react";
import { DetailSection } from "@/components/DetailSection";
import { ProjectScreenshot } from "@/components/ProjectScreenshot";
import type { Locale } from "@/lib/i18n";

const content = {
  ko: {
    title: "주요 화면과 사용 흐름",
    overview:
      "홈, 옷장, 가상 피팅, AI 채팅, 마이페이지로 구성했습니다. 사진과 의류를 선택해 가상 피팅을 진행하고 결과를 저장하며, 옷장 관리와 AI 상담으로 코디를 탐색할 수 있습니다.",
    screensAlt:
      "홈에서 피팅을 시작하고, 옷장에서 아이템을 관리하며, 가상 피팅과 AI 스타일링 상담을 이용하고 저장 결과를 확인하는 FitAI의 다섯 화면",
    screensCaption: "홈 · 옷장 · 가상 피팅 · AI 채팅 · 마이페이지",
    stepsLabel: "가상 피팅 진행 순서",
    steps: ["사진 선택", "의류 선택", "AI 가상 피팅", "결과 확인·저장"],
  },
  en: {
    title: "Main screens and user flow",
    overview:
      "The app has home, wardrobe, virtual fitting, AI chat and profile screens. You choose a photo and clothes, run a virtual fitting and save the result, and explore outfits with the wardrobe and the AI stylist.",
    screensAlt:
      "Five FitAI screens: starting a fitting from home, managing items in the wardrobe, virtual fitting, AI styling chat and saved results",
    screensCaption: "Home · Wardrobe · Virtual fitting · AI chat · Profile",
    stepsLabel: "Virtual fitting steps",
    steps: [
      "Choose a photo",
      "Choose clothes",
      "AI virtual fitting",
      "Review and save",
    ],
  },
} satisfies Record<Locale, unknown>;

export function FitAIOverview({ locale }: { locale: Locale }) {
  const t = content[locale];

  return (
    <DetailSection
      id="app-overview-heading"
      label="App overview"
      title={t.title}
    >
      <p className="mt-6 max-w-3xl leading-7 text-zinc-600 dark:text-zinc-400">
        {t.overview}
      </p>

      <div className="mt-8">
        <ProjectScreenshot
          src="/projects/fitai-screens.png"
          alt={t.screensAlt}
          caption={t.screensCaption}
          locale={locale}
          width={2076}
          height={1166}
          fullWidth
        />
      </div>

      <ol
        aria-label={t.stepsLabel}
        className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        {t.steps.map((step, index) => (
          <li key={step} className="flex items-center gap-3">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-zinc-200 font-mono text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="text-sm font-medium">{step}</span>
            {index < t.steps.length - 1 && (
              <ArrowRight
                aria-hidden="true"
                className="ml-auto hidden size-4 shrink-0 text-zinc-400 lg:block dark:text-zinc-600"
              />
            )}
          </li>
        ))}
      </ol>
    </DetailSection>
  );
}
