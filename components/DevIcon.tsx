import {
  Binary,
  Box,
  Globe,
  ShieldCheck,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { IconBox } from "@/components/IconBox";
import { SectionHeading } from "@/components/SectionHeading";
import { getMessages, type Locale } from "@/lib/i18n";
import { skillGroups, type Skill } from "@/lib/data/skills";
import { cn } from "@/lib/utils";

const groupIcons: Record<string, LucideIcon> = {
  "network-skills": ShieldCheck,
  "linux-skills": Terminal,
  "reversing-skills": Binary,
  "web-skills": Globe,
  "tool-skills": Box,
};

// Row 1: 5 + 4 + 3, row 2: 5 + 7, so the first gutter lines up.
const cardSpans = [
  "xl:col-span-5",
  "xl:col-span-4",
  "xl:col-span-3",
  "xl:col-span-5",
  "sm:col-span-2 xl:col-span-7",
];

export function DevIcon({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  return (
    <section>
      <SectionHeading title={t.skills} description={t.skillsIntro} />
      <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-12">
        {skillGroups.map((group, index) => (
          <div
            key={group.id}
            className={cn(
              "rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800",
              cardSpans[index],
            )}
          >
            <div className="flex items-center gap-3">
              <IconBox icon={groupIcons[group.id]} />
              <div className="min-w-0">
                <h3 id={group.id} className="font-semibold">
                  {group.label}
                </h3>
                <p className="text-sm break-keep text-zinc-500 dark:text-zinc-400">
                  {group.description[locale]}
                </p>
              </div>
            </div>
            <ul
              className="mt-5 flex flex-wrap gap-2"
              aria-labelledby={group.id}
            >
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center gap-2 rounded-lg bg-zinc-100 px-3 py-1.5 text-sm font-medium text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  {skill.logo && <SkillLogo logo={skill.logo} />}
                  {skill.name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function SkillLogo({ logo }: { logo: NonNullable<Skill["logo"]> }) {
  return (
    <span
      aria-hidden="true"
      style={{ maskImage: `url(/icons/mono/${logo.file}.svg)` }}
      className={`${logo.size ?? "size-4"} shrink-0 mask-contain mask-center mask-no-repeat ${logo.color}`}
    />
  );
}
