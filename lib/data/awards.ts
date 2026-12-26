import type { Locale } from "@/lib/i18n";

type Localized = Readonly<Record<Locale, string>>;

export const awardCategories = [
  { id: "external", label: { ko: "교외 대회", en: "External competitions" } },
  { id: "school", label: { ko: "교내 대회", en: "School competitions" } },
] as const;

export const awards: readonly {
  readonly year: string;
  readonly event: Localized;
  readonly award: Localized;
  readonly category: (typeof awardCategories)[number]["id"];
}[] = [
  {
    year: "2026",
    event: {
      ko: "사이버 가디언즈 CMX 대회",
      en: "Cyber Guardians CMX Competition",
    },
    award: { ko: "우수상", en: "Excellence Award" },
    category: "external",
  },
  {
    year: "2026",
    event: {
      ko: "경북 지역창업체험센터 청소년 창업 해커톤 대회",
      en: "Gyeongbuk Startup Experience Center Youth Startup Hackathon",
    },
    award: { ko: "창의상", en: "Creativity Award" },
    category: "external",
  },
  {
    year: "2026",
    event: {
      ko: "경북소프트웨어마이스터고등학교 APC 대회",
      en: "Gyeongbuk Software Meister High School APC",
    },
    award: { ko: "백엔드 아키텍처상", en: "Backend Architecture Award" },
    category: "school",
  },
  {
    year: "2026",
    event: {
      ko: "경북소프트웨어마이스터고등학교 AISW 개발자 부스트캠프",
      en: "Gyeongbuk Software Meister High School AISW Developer Boost Camp",
    },
    award: { ko: "최우수상", en: "Top Excellence Award" },
    category: "school",
  },
  {
    year: "2026",
    event: { ko: "대전 AI 영상 공모전", en: "Daejeon AI Video Contest" },
    award: { ko: "장려상", en: "Honorable Mention" },
    category: "external",
  },
  {
    year: "2026",
    event: {
      ko: "제23회 영천보현산별빛축제 청소년 AI 영상 공모전",
      en: "23rd Yeongcheon Bohyeonsan Starlight Festival Youth AI Video Contest",
    },
    award: { ko: "장려상", en: "Honorable Mention" },
    category: "external",
  },
  {
    year: "2026",
    event: {
      ko: "궁중문화축전 AI 영상 공모전",
      en: "K-Royal Culture Festival AI Video Contest",
    },
    award: { ko: "장려상", en: "Honorable Mention" },
    category: "external",
  },
  {
    year: "2026",
    event: {
      ko: "한국공항보안 대국민 AI 디지털 이미지 공모전",
      en: "Korea Airport Security Public AI Digital Image Contest",
    },
    award: { ko: "장려상", en: "Honorable Mention" },
    category: "external",
  },
];
