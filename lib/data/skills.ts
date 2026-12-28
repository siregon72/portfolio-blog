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
  skills: Skill[];
}[] = [
  {
    id: "network-skills",
    label: "Network & Security",
    skills: [
      { name: "nftables" },
      { name: "Suricata" },
      { name: "IPsec" },
      { name: "BIND 9" },
      { name: "DHCP" },
      { name: "tcpdump" },
      { name: "Nmap" },
    ],
  },
  {
    id: "linux-skills",
    label: "Linux",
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
    skills: [{ name: "IDA" }, { name: "Assembly" }, { name: "C" }],
  },
  {
    id: "web-skills",
    label: "Web",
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
