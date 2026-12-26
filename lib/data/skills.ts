import type { Locale } from "@/lib/i18n";

export type Skill = {
  name: string;
  logo?: {
    file: string;
    color: string;
    size?: string;
  };
};

export const skillGroups: {
  id: string;
  label: string;
  description: Readonly<Record<Locale, string>>;
  skills: Skill[];
}[] = [
  {
    id: "network-skills",
    label: "Network & Security",
    description: {
      ko: "방화벽, VPN, DNS와 패킷 분석",
      en: "Firewalls, VPNs, DNS and packet analysis",
    },
    skills: [
      { name: "nftables" },
      { name: "IPsec" },
      { name: "BIND 9" },
      { name: "DHCP" },
      { name: "tcpdump" },
    ],
  },
  {
    id: "linux-skills",
    label: "Linux",
    description: {
      ko: "사용하는 배포판",
      en: "Distributions I use",
    },
    skills: [
      {
        name: "Debian",
        logo: { file: "debian", color: "bg-[#a81d33] dark:bg-[#e0405f]" },
      },
      { name: "Ubuntu", logo: { file: "ubuntu", color: "bg-[#e95420]" } },
      {
        name: "CachyOS",
        logo: { file: "cachyos", color: "bg-[#008066] dark:bg-[#2dd4bf]" },
      },
    ],
  },
  {
    id: "reversing-skills",
    label: "Reverse Engineering",
    description: {
      ko: "실행 파일 분석과 패치",
      en: "Analyzing and patching executables",
    },
    skills: [{ name: "IDA" }, { name: "Assembly" }, { name: "C" }],
  },
  {
    id: "web-skills",
    label: "Web",
    description: {
      ko: "웹 서비스 개발과 배포",
      en: "Building and deploying web services",
    },
    skills: [
      {
        name: "React",
        logo: { file: "react", color: "bg-[#087ea4] dark:bg-[#61dafb]" },
      },
      {
        name: "JavaScript",
        logo: { file: "javascript", color: "bg-[#d6b400] dark:bg-[#f7df1e]" },
      },
      {
        name: "Cloudflare",
        logo: { file: "cloudflare", color: "bg-[#f6821f]" },
      },
    ],
  },
  {
    id: "tool-skills",
    label: "Virtualization & Tools",
    description: {
      ko: "실습 환경과 협업 도구",
      en: "Lab environments and everyday tools",
    },
    skills: [
      {
        name: "VMware",
        logo: {
          file: "vmware",
          color: "bg-current",
          size: "h-4 w-5",
        },
      },
      {
        name: "Wireshark",
        logo: { file: "wireshark", color: "bg-[#1679a7] dark:bg-[#4db5e6]" },
      },
      {
        name: "Packet Tracer",
        logo: {
          file: "cisco",
          color: "bg-current",
          size: "h-4 w-5",
        },
      },
      { name: "Git", logo: { file: "git", color: "bg-[#f05032]" } },
      { name: "GitHub", logo: { file: "github", color: "bg-current" } },
    ],
  },
];
