export type Skill = {
  readonly name: string;
  readonly color: string;
  readonly icon?: string;
};

type SkillGroup = {
  readonly id: string;
  readonly label: string;
  readonly skills: readonly Skill[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "network-skills",
    label: "Network & Security",
    skills: [
      { name: "nftables", color: "#2a6496" },
      { name: "IPsec", color: "#2a6496" },
      { name: "BIND 9", color: "#2a6496" },
      { name: "tcpdump", color: "#356b63" },
    ],
  },
  {
    id: "linux-skills",
    label: "Linux",
    skills: [
      { name: "Ubuntu", color: "#c7441a", icon: "ubuntu" },
      { name: "Debian", color: "#a81d33", icon: "debian" },
      { name: "CachyOS", color: "#0b7a75", icon: "cachyos" },
    ],
  },
  {
    id: "reversing-skills",
    label: "Reverse Engineering",
    skills: [
      { name: "IDA", color: "#6a4c93" },
      { name: "Assembly", color: "#6a4c93" },
      { name: "C", color: "#4a6a94" },
    ],
  },
  {
    id: "web-skills",
    label: "Web",
    skills: [
      { name: "TypeScript", color: "#3178c6", icon: "typescript" },
      { name: "React", color: "#20232a", icon: "react" },
      { name: "Cloudflare", color: "#b4530a", icon: "cloudflare" },
    ],
  },
  {
    id: "tool-skills",
    label: "Virtualization & Tools",
    skills: [
      { name: "VMware", color: "#607078" },
      { name: "Wireshark", color: "#1a6f99", icon: "wireshark" },
      { name: "Packet Tracer", color: "#0f7099", icon: "cisco" },
      { name: "Git", color: "#c93f22", icon: "git" },
      { name: "GitHub", color: "#181717", icon: "github" },
      { name: "Notion", color: "#000000", icon: "notion" },
      { name: "Claude", color: "#b1573a", icon: "claude" },
    ],
  },
];
