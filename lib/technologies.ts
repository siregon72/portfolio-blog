export type Technology = {
  name: string;
  icon?: string;
  iconClassName?: string;
  text?: string;
};

const technologyCatalog: Record<string, Technology> = {
  tauri: { name: "Tauri", icon: "/icons/tauri.svg" },
  applemusic: {
    name: "Apple Music",
    icon: "/icons/applemusic.svg",
    iconClassName: "dark:invert",
  },
  assembly: { name: "Assembly", text: "ASM" },
  c: { name: "C", icon: "/icons/c.svg" },
  "next.js": { name: "Next.js", icon: "/icons/nextjs.svg" },
  react: { name: "React", icon: "/icons/react.svg" },
  typescript: { name: "TypeScript", icon: "/icons/typescript.svg" },
  flutter: { name: "Flutter", icon: "/icons/flutter.svg" },
  dart: { name: "Dart", icon: "/icons/dart.svg" },
  geminiapi: { name: "Gemini API", icon: "/icons/gemini.svg" },
  openaiapi: {
    name: "OpenAI API",
    icon: "/icons/openai.svg",
    iconClassName: "dark:invert",
  },
  tailwindcss: { name: "Tailwind CSS", icon: "/icons/tailwindcss.svg" },
  linux: { name: "Linux", icon: "/icons/linux-original.svg" },
  rust: { name: "Rust", icon: "/icons/rust.svg", iconClassName: "dark:invert" },
  cloudflare: { name: "Cloudflare", icon: "/icons/cloudflare.svg" },
  supabase: { name: "Supabase", icon: "/icons/supabase.svg" },
  javascript: { name: "JavaScript", icon: "/icons/javascript.svg" },
  github: {
    name: "GitHub",
    icon: "/icons/github.svg",
    iconClassName: "dark:invert",
  },
};

export function getTechnology(name: string): Technology {
  const key = name
    .trim()
    .replace(/\s+\d+(?:\.\d+)*$/, "")
    .replace(/\s+/g, "")
    .toLowerCase();

  return Object.hasOwn(technologyCatalog, key)
    ? technologyCatalog[key]
    : { name };
}
