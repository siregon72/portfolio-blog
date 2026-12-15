import type { Project } from "@/lib/types/project";

export const projects: readonly Project[] = [
  {
    slug: "fitai",
    featured: true,
    category: "project",
    title: "FitAI",
    englishTitle: "AI Virtual Fitting & Styling",
    summary:
      "내 사진과 원하는 옷으로 착용 모습을 미리 확인하고, 옷장 관리와 AI 상담으로 코디를 탐색하는 Flutter 기반 앱입니다.",
    description:
      "FitAI는 전신 사진과 의류 이미지를 활용해 착용 모습을 미리 확인할 수 있는 AI 가상 피팅 앱입니다. 홈, 옷장, 가상 피팅, AI 채팅, 마이페이지로 화면을 구성하고, 옷장에 등록한 아이템을 선택해 피팅하거나 생성 결과를 저장할 수 있도록 구현했습니다. Gemini로 피팅 이미지를 생성하고 인물 유지와 의류 적용 여부를 검증하며, OpenAI API를 활용해 이전 대화를 참고하는 패션 스타일링 상담을 제공합니다.",
    year: "2026",
    status: "개발·개선 중",
    technologies: ["Flutter", "Dart", "TypeScript", "Gemini API", "OpenAI API"],
    image: "/projects/fitai.png",
    imageAlt: "FitAI 로고와 AI 가상 피팅 앱의 모바일 화면 목업",
    imageAspectRatio: 1920 / 1080,
    contributions: [
      "Flutter로 주요 화면과 이미지 선택 흐름을 구현하고, 화면을 이동해도 피팅 선택 상태가 유지되도록 관리했습니다.",
      "전신 사진과 최대 두 개의 의류 이미지를 활용한 가상 피팅을 구현하고, 생성 결과를 검증한 뒤 필요한 경우 다시 생성하도록 구성했습니다.",
      "Supabase Edge Functions에서 AI API 호출과 비밀 키를 관리하도록 앱과 서버의 역할을 분리했습니다.",
      "옷장 데이터와 피팅 결과를 기기에 저장하고, 앱을 다시 실행해도 복원할 수 있도록 구현했습니다.",
      "완료된 질문과 답변을 다음 요청에 전달해 상담 맥락을 유지하고, 실패한 요청을 중복 없이 재시도하도록 구성했습니다.",
    ],
    troubleshooting: [
      {
        title: "원본 사진 그대로 반환 차단",
        problem:
          "AI가 옷을 입히지 않고 원본 사진을 그대로 반환해도 성공으로 처리되는 문제가 있었습니다.",
        solution:
          "생성된 이미지의 Base64 데이터를 업로드한 인물·의류·추가 의류 이미지와 비교해, 입력과 동일한 이미지라면 결과로 사용하지 않고 보정 지시를 설정해 다시 생성하도록 처리했습니다.",
        result:
          "원본과 같은 이미지는 결과로 노출되지 않고, 수정 지시와 함께 자동으로 다시 생성되도록 했습니다.",
      },
      {
        title: "피팅 응답 속도 개선",
        problem:
          "생성·검증·재생성이 이어지면서 응답이 지연되고, 120초를 초과하는 경우가 발생했습니다.",
        solution:
          "검증 모델을 Gemini 2.5 Flash에서 3.5 Flash-Lite로 교체하고 thinkingLevel을 minimal로 설정했습니다. 전체 처리 기한을 85초로 두어 남은 시간이 30초 미만이면 재생성을 중단하고, 입력 이미지는 최대 너비 1800px·품질 88로 압축해 전송했습니다.",
        result:
          "배포 서버에서 5회 측정한 결과, 평균 응답 시간을 22.2초로 단축했습니다.",
      },
    ],
  },
  {
    slug: "sonnely",
    category: "project",
    title: "Sonnely",
    englishTitle: "Apple Music Desktop Client",
    summary:
      "Windows, macOS, Linux에서 Apple Music을 듣고 재생에 맞춰 가사를 볼 수 있는 오픈 소스 데스크톱 앱입니다. AGPL-3.0으로 소스 코드를 공개했습니다.",
    description:
      "Sonnely는 Windows, macOS, Linux에서 사용할 수 있는 오픈 소스 Apple Music 클라이언트입니다. 홈에서 추천 음악을 탐색하고, 재생 화면에서 곡의 진행에 맞춰 가사를 따라갈 수 있습니다.",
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
    image: "/projects/sonnely/landing-hero.webp",
    imageAlt: "Apple Music 데스크톱 플레이어 Sonnely의 공식 홈페이지 첫 화면",
    imageAspectRatio: 1600 / 650,
    contributions: [
      "Next.js로 웹 플레이어를 만들고 MusicKit JS로 Apple Music 로그인과 음악 재생을 구현했습니다.",
      "Windows와 macOS에서는 Tauri와 Rust로 웹 플레이어를 감싸고 자동 업데이트를 구현했습니다. Linux에서는 보호된 음원을 재생할 수 있도록 Chromium 기반 브라우저의 앱 창에서 플레이어를 엽니다.",
      "Media Session API를 연동해 잠금 화면과 키보드의 미디어 키로 재생을 제어할 수 있도록 했습니다.",
    ],
    troubleshooting: [
      {
        title: "한국 차트의 곡을 찾지 못하는 오류",
        problem:
          "한국 차트에서 곡을 선택하면 MusicKit이 기본값인 미국 스토어에서 곡 ID를 조회해 NOT_FOUND 오류가 발생했습니다.",
        solution: '한국 차트를 재생할 때 storefrontId를 "kr"로 지정했습니다.',
        result:
          "차트와 재생에 같은 스토어를 사용해 한국 차트의 곡을 재생할 수 있게 됐습니다.",
      },
      {
        title: "전체 재생 시 요청 제한 오류",
        problem:
          "곡 ID로 대기열을 만들면 MusicKit이 16곡씩 7개 요청을 동시에 보내 메타데이터를 다시 조회했습니다. Apple 서버가 HTTP 429를 반환하면서 재생이 시작되지 않았습니다.",
        solution:
          "setQueue({ songs: ids }) 대신 setQueue({ items })로 이미 불러온 곡 정보를 전달했습니다.",
        result:
          "메타데이터를 추가로 요청하지 않고 전체 재생을 시작할 수 있게 됐습니다.",
      },
      {
        title: "대기열에서 같은 곡 구분하기",
        problem:
          "곡 ID를 React의 key와 이동 기준으로 사용해 같은 곡을 여러 번 추가하면 선택한 항목을 구분할 수 없었습니다.",
        solution:
          "곡 ID 대신 대기열의 위치를 기준으로 항목을 렌더링하고 이동하도록 변경했습니다.",
        result: "같은 곡이 여러 번 있어도 선택한 항목만 옮길 수 있게 됐습니다.",
      },
      {
        title: "연속 재생 중 가사 동기화",
        problem:
          "MusicKit이 하나의 오디오 요소로 여러 곡을 재생해 두 번째 곡부터 audio.currentTime에 이전 곡의 재생 시간이 누적됐습니다. currentPlaybackTime은 초 단위로 반올림돼 가사가 건너뛰기도 했습니다.",
        solution:
          "현재 곡의 재생 위치를 별도로 추적하는 시계를 구현하고 이 시간을 기준으로 가사를 갱신했습니다.",
        result:
          "곡이 바뀌어도 이전 곡의 길이만큼 가사가 앞서 나가지 않도록 했습니다.",
      },
      {
        title: "Electron에서 Tauri로 전환해 설치 용량 줄이기",
        problem:
          "castLabs Electron 앱은 Chromium을 함께 배포해 설치 파일이 컸습니다. 전곡 재생에 필요한 VMP 서명도 npm install을 실행할 때마다 다시 해야 했고, 매달 토큰을 재인증해야 했습니다.",
        solution:
          "2026년 12월 9일에 데스크톱 앱을 Tauri 2로 다시 만들었습니다. Windows에서는 WebView2로, macOS에서는 WKWebView로 웹 앱을 불러옵니다. Windows에서는 Edge의 Widevine으로 VMP 서명 없이 전곡을 재생할 수 있습니다.",
        result:
          "Windows 설치 파일은 전환 당시 약 1.5MB로 줄었고 현재는 약 2.2MB입니다. 배포 과정에서 VMP 서명 단계도 사라졌습니다.",
      },
      {
        title: "단어별 가사 표시가 끊기는 현상",
        problem:
          "재생 위치를 100ms마다 React 상태에 기록하면서 가사 화면 전체가 매번 다시 렌더링됐습니다. 시간이 지날수록 단어에 색이 채워지는 동작이 끊겼습니다.",
        solution:
          "현재 가사 줄이 바뀔 때만 React가 가사 화면을 다시 렌더링하도록 했습니다. 단어별 진행률과 간주를 나타내는 점은 requestAnimationFrame으로 재생 시간에 맞춰 DOM에 직접 그렸습니다.",
        result:
          "가사 화면 전체를 반복해서 렌더링하지 않아도 단어마다 색이 부드럽게 채워집니다.",
      },
      {
        title: "다음 곡 재생 전 대기 시간 줄이기",
        problem:
          "곡을 클릭한 뒤에야 재생 정보를 조회했고, Apple 재생 서버에 새로 연결하는 데 2~5초가 걸렸습니다. 약 10초 동안 요청이 없으면 별도 알림 없이 연결이 끊겨 다음 요청에서 ‘Failed to fetch’ 오류가 발생했습니다.",
        solution:
          "곡 위에 포인터가 150ms 이상 머물면 MusicKit의 prepareToPlay로 재생 정보를 미리 불러오고 setQueue에서 준비된 항목을 재사용했습니다. 최대 30곡의 정보를 10분간 캐시하고 앱을 사용하는 동안 5초마다 작은 요청을 보내 연결을 유지했습니다.",
        result:
          "미리 불러온 곡을 클릭하면 재생 정보를 다시 조회하거나 서버에 새로 연결할 필요 없이 재생을 시작할 수 있게 됐습니다.",
      },
    ],
  },
  {
    slug: "2048-reverse-engineering",
    category: "project",
    title: "2048 Reverse Engineering & Binary Patching",
    englishTitle: "Reverse Engineering",
    summary:
      "2048 실행 파일을 IDA로 분석하고, 소스코드 수정 없이 바이너리를 패치해 획득 점수를 변경했습니다.",
    description:
      "오픈소스 2048 게임의 실행 파일을 IDA로 분석하고, 점수 계산 로직을 찾아 소스코드를 수정하지 않고 바이너리 패치를 통해 획득 점수를 변경한 프로젝트입니다.",
    year: "2026",
    status: "분석·패치 완료",
    technologies: ["Assembly", "C", "macOS"],
    image: "/projects/2048-reverse-engineering/patched-game.png",
    imageAlt: "바이너리 패치 후 실행한 2048 게임 화면",
    caseStudy: "2048-reverse-engineering",
    contributions: [],
    troubleshooting: [],
  },
  {
    slug: "soundmotion",
    category: "project",
    title: "Sound Motion",
    englishTitle: "SoundMotion",
    summary:
      "음악 탐색부터 재생까지 자연스럽게 이어지는 경험을 제공하는 반응형 음악 플레이어입니다.",
    description:
      "SoundMotion은 음악 탐색부터 재생까지 자연스럽게 이어지는 경험을 제공하는 음악 플레이어입니다. 앨범 아트와 음악 정보를 중심으로 콘텐츠에 몰입할 수 있도록 구성하고, 다양한 화면에서 편안하게 사용할 수 있는 반응형 인터페이스와 다크 테마를 적용했습니다.",
    year: "2026",
    status: "개발 종료",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Cloudflare",
      "Supabase",
    ],
    image: "/projects/soundmotion-player.png",
    imageAlt: "SoundMotion 음악 비주얼라이저 프로젝트 화면",
    contributions: [
      "서비스의 주요 기능과 화면 구성을 정의하고, 음악 탐색부터 재생까지 이어지는 전체 프로젝트 구조를 설계했습니다.",
      "사용자 흐름을 고려한 반응형 웹 UI/UX를 설계·구현해 다양한 화면 크기에서도 일관된 사용 경험을 제공했습니다.",
      "Canvas를 활용한 음악 플레이어를 구현하고, 재생 상태와 화면 정보가 일치하도록 관리했습니다.",
    ],
    troubleshooting: [
      {
        title: "Canvas 값 업데이트로 인한 잦은 재렌더링",
        problem:
          "Canvas의 실시간 값을 useState로 관리하면서 값이 바뀔 때마다 React 컴포넌트가 반복 렌더링되고 화면이 끊기는 문제가 발생했습니다.",
        solution:
          "고빈도로 바뀌는 Canvas 값을 useRef로 관리해 React 상태와 분리하고, 불필요한 재렌더링을 줄였습니다.",
        result:
          "화면 성능을 개선하고 Canvas 애니메이션이 더 부드럽게 동작하도록 했습니다. 이 경험을 통해 자주 변하지만 React 렌더링을 유발할 필요가 없는 값은 useRef로 관리하는 것이 효과적임을 배웠습니다.",
      },
      {
        title: "오디오 상태와 화면 상태의 불일치",
        problem:
          "재생 버튼, 진행 시간, 선택된 트랙 정보를 각각 관리하면서 실제 오디오 상태와 화면에 표시되는 정보가 어긋나는 문제가 발생했습니다.",
        solution:
          "현재 트랙과 재생 여부, 재생 시간을 하나의 상태 흐름으로 통합하고 오디오 이벤트를 기준으로 화면이 갱신되도록 구성했습니다.",
        result:
          "트랙을 변경하거나 재생 위치를 이동해도 플레이어 정보가 즉시 동기화되어 일관된 음악 감상 경험을 제공할 수 있게 되었습니다.",
      },
      {
        title: "반응형 화면에서 발생하는 플레이어 레이아웃 문제",
        problem:
          "화면 폭이 줄어들면서 앨범 정보와 재생 컨트롤이 겹치거나 일부 버튼의 터치 영역이 지나치게 작아지는 문제가 있었습니다.",
        solution:
          "화면 크기에 따라 정보 배치와 컨트롤 구조가 변경되도록 반응형 레이아웃을 설계하고, 모바일 환경에서는 핵심 기능을 중심으로 인터페이스를 단순화했습니다.",
        result:
          "데스크톱과 모바일 모두에서 정보의 우선순위가 유지되고, 주요 재생 기능을 편리하게 조작할 수 있게 되었습니다.",
      },
    ],
  },
  {
    slug: "developer-portfolio",
    category: "project",
    title: "Protfolio Blog",
    englishTitle: "Developer Portfolio",
    summary:
      "프로필, 기술 스택, 수상 내역과 프로젝트 경험을 한곳에서 소개하는 반응형 포트폴리오 웹사이트입니다.",
    description:
      "Next.js App Router와 TypeScript로 만든 개인 포트폴리오 웹사이트입니다. 첫 화면에서 프로필과 기술 스택, 수상 내역을 소개하고, 프로젝트 페이지에서는 프로젝트와 서브 프로젝트를 나누어 보여줍니다. 각 항목은 기여 내용과 문제 해결 과정을 담은 상세 페이지로 이어지며, 모바일 화면과 시스템 테마 설정도 지원합니다.",
    year: "2026",
    status: "개발·개선 중",
    technologies: ["Next.js 16", "React 19", "TypeScript", "Tailwind CSS 4"],
    image: "/projects/developer-portfolio-home.png",
    imageAlt: "포트폴리오 웹사이트의 다크 모드 홈 화면",
    imageAspectRatio: 2842 / 1712,
    contributions: [],
    troubleshooting: [],
  },
  {
    slug: "ctf-writeup-manager",
    category: "subproject",
    title: "CTF Writeup Manager",
    englishTitle: "CTF Writeup Manager",
    summary:
      "CTF 문제 풀이를 분야별로 기록하고 관리하는 Flask 기반 웹앱입니다.",
    description:
      "CTF 문제의 이름과 분야, 풀이 과정을 한곳에 기록하고 관리하는 웹 애플리케이션입니다. 문제 풀이를 추가·조회·수정·삭제할 수 있으며, 최신 기록 목록에서 원하는 문제를 선택해 상세 내용을 확인할 수 있습니다.",
    year: "2026",
    status: "구현 완료",
    technologies: ["Python", "Flask", "Tailwind CSS"],
    image: "/projects/ctf-writeup-manager.png",
    imageAlt: "CTF Writeup Manager의 Reversing 문제 풀이 상세 화면",
    contributions: [
      "Flask 라우트와 SQLite를 사용해 풀이 기록의 추가·조회·수정·삭제 기능을 구현했습니다.",
      "Reversing, Pwn, Web, Crypto, Forensics 분야로 기록을 분류하고 최신 기록부터 목록에 표시했습니다.",
      "문제 목록에서 항목을 선택하면 풀이 상세 화면을 볼 수 있도록 구성했습니다.",
      "기록이 없을 때 안내 화면을 표시하고, 존재하지 않는 기록 요청은 404로 처리했습니다.",
      "조회와 데이터 변경에 SQL 매개변수 바인딩을 적용하고, Tailwind CSS로 반응형 화면을 구성했습니다.",
    ],
    learnings: [
      "Flask 라우트와 SQLite를 연결해 데이터의 추가·조회·수정·삭제가 처리되는 흐름을 익혔습니다.",
      "SQL 매개변수 바인딩을 적용하며 사용자 입력과 SQL 쿼리를 분리해 안전하게 처리하는 방법을 배웠습니다.",
      "기록 목록과 상세 화면을 구성하며, 빈 목록과 잘못된 요청에 대한 사용자 안내도 함께 설계했습니다.",
    ],
    troubleshooting: [],
  },
  {
    slug: "simplechat",
    category: "subproject",
    title: "Simple Chat",
    englishTitle: "SimpleChat",
    summary:
      "Java Socket과 Thread로 구현한 콘솔 기반 실시간 1:1 채팅 프로그램입니다.",
    description:
      "Java의 Socket과 ServerSocket을 활용한 콘솔 기반 1:1 채팅 프로그램입니다. ChatServer가 5001번 포트에서 클라이언트 접속을 기다리고, 연결 후에는 서버와 클라이언트가 TCP 소켓의 입출력 스트림으로 메시지를 주고받습니다. 수신 작업을 별도 스레드에서 실행해 메시지를 받으면서도 직접 입력하고 전송할 수 있도록 구현했습니다.",
    year: "2026",
    status: "구현 완료",
    technologies: ["Java"],
    image: "/projects/simplechat.png",
    imageAlt:
      "SimpleChat 서버와 클라이언트 콘솔에서 test와 test2 메시지를 주고받는 실행 화면",
    imageAspectRatio: 2916 / 530,
    contributions: [
      "ServerSocket으로 5001번 포트에 채팅 서버를 열고 클라이언트 접속을 기다리도록 구현했습니다.",
      "Socket으로 서버와 클라이언트를 연결하고 입출력 스트림을 사용한 양방향 통신을 구현했습니다.",
      "BufferedReader로 상대방의 메시지를 수신하고 PrintWriter로 콘솔에서 입력한 메시지를 전송했습니다.",
      "메시지 수신 작업을 별도의 Thread로 분리해 수신과 사용자 입력을 동시에 처리했습니다.",
    ],
    learnings: [
      "서버의 접속 대기부터 클라이언트 연결까지 TCP 소켓 통신의 기본 흐름을 이해했습니다.",
      "입출력 스트림을 통해 서버와 클라이언트 사이에 메시지가 전달되는 방식을 학습했습니다.",
      "스레드를 활용해 메시지 수신과 사용자 입력을 동시에 처리하는 방식을 경험했습니다.",
    ],
    troubleshooting: [],
  },
];
