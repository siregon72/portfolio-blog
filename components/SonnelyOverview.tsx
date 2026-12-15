import { DetailSection } from "@/components/DetailSection";
import { ProjectScreenshot } from "@/components/ProjectScreenshot";

const modes = [
  {
    name: "default",
    height: 1008,
    caption:
      "기본 · 앨범 커버와 재생 버튼 옆에서 가사, 다음 곡, 곡 정보를 탭으로 전환합니다.",
  },
  {
    name: "immersive",
    height: 1002,
    caption:
      "몰입 · 화면을 채운 앨범 커버 위에 노래에 맞춰 가사가 크게 표시됩니다.",
  },
  {
    name: "coverflow",
    height: 995,
    caption: "커버 플로우 · 대기열을 입체적으로 펼쳐진 앨범 커버로 탐색합니다.",
  },
  {
    name: "vinyl",
    height: 1000,
    caption:
      "바이닐 · 앨범 커버 옆에서 레코드가 돌아가고 다음 곡 목록이 보입니다.",
  },
  {
    name: "clock",
    height: 1000,
    caption: "시계 · 큰 시계와 함께 지금 듣는 곡을 보여 줍니다.",
  },
];

export function SonnelyOverview() {
  return (
    <>
      <DetailSection
        id="overview-heading"
        label="Overview"
        title="Loop에서 Sonnely로"
      >
        <div className="mt-8 grid items-center gap-6 md:grid-cols-2">
          <ProjectScreenshot
            src="/projects/sonnely/home.webp"
            width={1600}
            height={1020}
            alt="왼쪽에 탐색 메뉴가 있고 오른쪽에 추천 음악이 표시된 Sonnely 홈 화면"
            caption="홈 · Apple Music 추천 음악과 보관함을 탐색합니다."
          />
          <p className="leading-7 text-zinc-700 dark:text-zinc-300">
            처음에는 국내 인디 음악을 올리고 차트를 공유하는 플랫폼 Loop를
            만들었습니다. 이후 기존 스트리밍 서비스의 음악을 데스크톱에서 듣는
            앱으로 방향을 바꿨습니다. Spotify 개발 모드에서는 사용자가 5명으로
            제한돼 Apple MusicKit을 선택했고, 상표권 충돌을 피하기 위해 이름을
            Sonnely로 바꿨습니다.
          </p>
        </div>
      </DetailSection>
      <DetailSection
        id="now-playing-heading"
        label="Now Playing"
        title="다섯 가지 재생 화면"
      >
        <p className="mt-4 leading-7 text-zinc-700 dark:text-zinc-300">
          Sonnely에서는 음악을 들으면서 다음 다섯 가지 모드 중 원하는 재생
          화면을 선택할 수 있습니다.
        </p>
        <div className="mt-8 grid gap-x-6 gap-y-8 md:grid-cols-2">
          {modes.map(({ name, height, caption }) => (
            <ProjectScreenshot
              key={name}
              src={`/projects/sonnely/mode-${name}.webp`}
              width={1600}
              height={height}
              alt={caption}
              caption={caption}
            />
          ))}
        </div>
      </DetailSection>
    </>
  );
}
