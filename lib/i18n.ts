export type Locale = "ko" | "en";

// English is the default language and has no prefix.
export function localePath(locale: Locale, path: string): string {
  if (locale === "en") return path;
  return path === "/" ? "/ko" : `/ko${path}`;
}

// Maps a pathname to the same page in the other language.
export function switchLocalePath(pathname: string): string {
  if (pathname === "/ko") return "/";
  if (pathname.startsWith("/ko/")) return pathname.slice("/ko".length);
  return localePath("ko", pathname);
}

const ko = {
  siteDescription: "개발자 포트폴리오",
  projectsDescription: "최시훈의 프로젝트와 문제 해결 과정을 소개합니다.",
  blogDescription: "최시훈이 네트워크와 보안을 공부하며 쓴 글입니다.",
  noPosts: "아직 올린 글이 없습니다.",
  contactDescription: "최시훈에게 연락하는 방법입니다.",
  contactIntro: "궁금한 점이 있으면 편하게 연락해 주세요.",
  notFound: "페이지를 찾을 수 없습니다.",
  mainMenu: "주 메뉴",
  toggleTheme: "다크모드 전환",
  profilePhoto: "프로필 사진",
  schoolLogo: "경북소프트웨어마이스터고등학교 로고",
  school: "경북소프트웨어마이스터고등학교",
  intro:
    "네트워크 보안 엔지니어를 목표로 리눅스와 네트워크 보안을 공부하고 있습니다. 웹 서비스도 만들고 있습니다.",
  skills: "기술",
  awards: "수상",
  awardList: "수상 이력",
  projectList: "프로젝트 목록",
  allProjects: "모든 프로젝트",
  openSource: "오픈 소스",
  technologies: "사용 기술",
  troubleshooting: "문제 해결 과정",
  problem: "문제",
  cause: "원인",
  solution: "해결",
  result: "결과",
  zoom: "확대 보기",
  closeZoom: "확대 이미지 닫기",
  zoomHint: "아래 링크로 원본 크기의 이미지를 볼 수 있습니다.",
  openOriginal: "원본 크기로 보기",
  missingImage: "프로젝트 이미지",
};

export type Messages = typeof ko;

const en: Messages = {
  siteDescription: "Developer portfolio",
  projectsDescription:
    "Projects by Sihoon Choi, with the problems solved along the way.",
  blogDescription: "Notes by Sihoon Choi on networking and security.",
  noPosts: "No posts yet.",
  contactDescription: "How to get in touch with Sihoon Choi.",
  contactIntro: "If you have a question, feel free to get in touch.",
  notFound: "This page could not be found.",
  mainMenu: "Main menu",
  toggleTheme: "Toggle dark mode",
  profilePhoto: "Profile photo",
  schoolLogo: "Gyeongbuk Software Meister High School logo",
  school: "Gyeongbuk Software Meister High School",
  intro:
    "I'm studying Linux and network security to become a network security engineer. I also build web services.",
  skills: "Skills",
  awards: "Awards",
  awardList: "awards",
  projectList: "Project list",
  allProjects: "All projects",
  openSource: "Open source",
  technologies: "Technologies used",
  troubleshooting: "Problems and solutions",
  problem: "Problem",
  cause: "Cause",
  solution: "Solution",
  result: "Result",
  zoom: "view larger",
  closeZoom: "Close larger image",
  zoomHint: "Use the link below to open the image at full size.",
  openOriginal: "Open full size",
  missingImage: "Project image",
};

const messages: Record<Locale, Messages> = { ko, en };

export function getMessages(locale: Locale): Messages {
  return messages[locale];
}
