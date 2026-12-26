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
  blogIntro: "네트워크와 보안을 공부하며 쓴 글입니다.",
  noPosts: "아직 올린 글이 없습니다.",
  contactDescription: "최시훈에게 연락하는 방법입니다.",
  contactTitle: "편하게 연락해 주세요.",
  contactInvite: "프로젝트나 네트워크 보안 이야기라면 언제든 좋습니다.",
  contactIntro: "궁금한 점이 있으면 편하게 연락해 주세요.",
  notFound: "페이지를 찾을 수 없습니다.",
  mainMenu: "주 메뉴",
  footerMenu: "아래 메뉴",
  toggleTheme: "다크모드 전환",
  profilePhoto: "프로필 사진",
  name: "최시훈",
  greeting: "안녕하세요, 최시훈입니다.",
  jobTitle: "네트워크 보안 엔지니어",
  // The zero-width space lets the name wrap on narrow screens.
  school: "경북소프트웨어\u200b마이스터고등학교",
  intro:
    "네트워크 보안 엔지니어를 목표로 리눅스와 네트워크 보안을 공부하고 있습니다. 웹 서비스도 만들고 있습니다.",
  viewProjects: "프로젝트 보기",
  getInTouch: "연락하기",
  skills: "기술",
  skillsIntro: "실습과 프로젝트에서 써 본 기술입니다.",
  awards: "수상",
  awardsIntro: "대회와 공모전에서 받은 상입니다.",
  projects: "프로젝트",
  projectsIntro: "네트워크 구축부터 앱 개발, 리버싱까지 해 본 프로젝트입니다.",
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
  blogIntro: "Notes from studying networking and security.",
  noPosts: "No posts yet.",
  contactDescription: "How to get in touch with Sihoon Choi.",
  contactTitle: "Let's talk",
  contactInvite:
    "I'm always happy to talk about my projects or network security.",
  contactIntro: "If you have a question, feel free to get in touch.",
  notFound: "This page could not be found.",
  mainMenu: "Main menu",
  footerMenu: "Footer menu",
  toggleTheme: "Toggle dark mode",
  profilePhoto: "Profile photo",
  name: "Sihoon Choi",
  greeting: "Hi, I'm Sihoon Choi.",
  jobTitle: "Network Security Engineer",
  school: "Gyeongbuk Software Meister High School",
  intro:
    "I'm studying Linux and network security to become a network security engineer. I also build web services.",
  viewProjects: "View projects",
  getInTouch: "Get in touch",
  skills: "Skills",
  skillsIntro: "What I have used in labs and projects.",
  awards: "Awards",
  awardsIntro: "From competitions and contests.",
  projects: "Projects",
  projectsIntro: "From network labs to apps and reverse engineering.",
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
