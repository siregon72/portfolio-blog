import type { Project } from "@/lib/types/project";

export const projects: readonly Project[] = [
  {
    slug: "hq-branch-vpn",
    featured: true,
    caseStudy: "hq-branch-vpn",
    title: "본사–지사 IPsec VPN 구축",
    englishTitle: "Site-to-Site VPN Lab",
    year: "2026.12",
    status: "구축·검증 완료",
    technologies: ["Linux", "nftables", "IPsec", "BIND 9", "tcpdump", "VMware"],
    image: "/projects/hq-branch-vpn/ipsec-topology.png",
    imageAspectRatio: 1672 / 941,
    imageAlt: "본사의 R1과 지사의 R3를 IPsec 터널로 연결한 네트워크 구성도",
    summary:
      "본사와 지사 네트워크를 IPsec 터널로 연결하고, 방화벽과 DNS까지 맞춰 지사 PC가 본사 서버를 내부 주소로 쓰도록 구축했습니다.",
    description:
      "VMware에 Debian 가상 머신 7대로 본사, 지사, 인터넷 구간을 만들고 두 지점을 IPsec 터널로 직접 연결해 본 개인 프로젝트입니다. 암호 방식은 AES-256-GCM으로 정하고, 터널에서 복호화된 통신을 구분하는 방화벽 규칙을 넣었습니다. 인터넷 구간에서 패킷을 캡처해 본사와 지사 사이의 통신이 암호화되는 것도 확인했습니다.",
  },
  {
    slug: "intrusion-detection",
    featured: true,
    caseStudy: "intrusion-detection",
    title: "Suricata 침입 탐지와 차단",
    englishTitle: "Intrusion Detection Lab",
    year: "2026.12",
    status: "구축·검증 완료",
    technologies: ["Linux", "Suricata", "nftables", "Bash", "Nmap", "VMware"],
    image: "/projects/intrusion-detection/topology.png",
    imageAspectRatio: 1920 / 1080,
    imageAlt:
      "외부의 attacker가 보낸 공격을 fw의 Suricata가 탐지하고 nftables가 막는 구성도",
    summary:
      "방화벽에 Suricata를 올려 포트 스캔, 웹 공격, 접속 몰아치기를 탐지하고, 공격한 주소를 nftables로 자동 차단하도록 구축했습니다.",
    description:
      "VMware에 Debian 가상 머신 3대로 외부, 방화벽, 웹 서버를 만들고 직접 공격하며 탐지하고 막아 본 개인 프로젝트입니다. Suricata가 공격을 찾으면 스크립트가 공격한 주소를 nftables 차단 목록에 10분 동안 넣습니다. 같은 공격을 차단 전후로 다시 보내 비교하고, 정상 접속은 그대로 되는지도 확인했습니다.",
  },
  {
    slug: "sonnely",
    featured: true,
    title: "Sonnely",
    englishTitle: "Apple Music Desktop Client",
    summary:
      "Windows, macOS, Linux에서 Apple Music을 듣고 재생에 맞춰 가사를 볼 수 있는 오픈 소스 데스크톱 앱입니다.",
    description:
      "Sonnely는 Windows, macOS, Linux에서 사용할 수 있는 오픈 소스 Apple Music 클라이언트입니다. Next.js와 MusicKit JS로 웹 플레이어를 만들고, Windows와 macOS에서는 Tauri와 Rust로 감싸 데스크톱 앱으로 배포합니다.",
    year: "2026.12.05 ~ 현재",
    status: "개발 중",
    openSource: {
      license: "AGPL-3.0",
      githubUrl: "https://github.com/sonnelyapp/sonnely",
    },
    links: [{ label: "sonnely.app", href: "https://sonnely.app" }],
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Tauri",
      "Rust",
      "Apple Music",
    ],
    image: "/projects/sonnely/logo-hero-2x.webp",
    imageAlt: "어두운 배경 위의 Sonnely 로고",
    imageAspectRatio: 2400 / 1260,
    imageUnoptimized: true,
  },
  {
    slug: "fitai",
    featured: true,
    title: "FitAI",
    englishTitle: "AI Virtual Fitting & Styling",
    summary:
      "내 사진과 원하는 옷으로 착용 모습을 미리 확인하고, 옷장 관리와 AI 상담으로 코디를 탐색하는 Flutter 기반 앱입니다.",
    description:
      "FitAI는 전신 사진과 의류 이미지를 활용해 착용 모습을 미리 확인할 수 있는 AI 가상 피팅 앱입니다. 홈, 옷장, 가상 피팅, AI 채팅, 마이페이지로 화면을 구성하고, 옷장에 등록한 아이템을 선택해 피팅하거나 생성 결과를 저장할 수 있도록 구현했습니다. Gemini로 피팅 이미지를 생성하고 인물 유지와 의류 적용 여부를 검증하며, OpenAI API를 활용해 이전 대화를 참고하는 패션 스타일링 상담을 제공합니다. AI API 호출과 비밀 키는 앱이 아닌 Supabase Edge Functions에서 관리합니다.",
    year: "2026",
    status: "개발·개선 중",
    technologies: ["Flutter", "Dart", "TypeScript", "Gemini API", "OpenAI API"],
    image: "/projects/fitai.png",
    imageAlt: "FitAI 로고와 AI 가상 피팅 앱의 모바일 화면 목업",
    imageAspectRatio: 1920 / 1080,
  },
  {
    slug: "2048-reverse-engineering",
    title: "2048 Reverse Engineering & Binary Patching",
    englishTitle: "Reverse Engineering",
    summary:
      "2048 실행 파일을 IDA로 분석하고, 소스코드 수정 없이 바이너리를 패치해 획득 점수를 변경했습니다.",
    description:
      "오픈소스 2048 게임의 실행 파일을 IDA로 분석하고, 점수 계산 로직을 찾아 소스코드를 수정하지 않고 바이너리 패치를 통해 획득 점수를 변경한 프로젝트입니다.",
    year: "2026",
    status: "분석·패치 완료",
    technologies: ["Assembly", "C", "macOS"],
    image: "/projects/2048-reverse-engineering/main-functions.png",
    imageAlt: "IDA에서 2048 실행 파일의 함수 목록과 main 함수를 분석하는 화면",
    caseStudy: "2048-reverse-engineering",
  },
];
