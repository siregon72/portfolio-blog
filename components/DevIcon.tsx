import {
  Binary,
  Box,
  Globe,
  ShieldCheck,
  Terminal,
  type LucideIcon,
} from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { IconBox } from "@/components/IconBox";
import { SectionHeading } from "@/components/SectionHeading";
import { getMessages, type Locale } from "@/lib/i18n";
import { skillGroups, type Skill } from "@/lib/data/skills";

const groupIcons: Record<string, LucideIcon> = {
  "network-skills": ShieldCheck,
  "linux-skills": Terminal,
  "reversing-skills": Binary,
  "web-skills": Globe,
  "tool-skills": Box,
};

export function DevIcon({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  return (
    <section>
      <SectionHeading title={t.skills} description={t.skillsIntro} />
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {skillGroups.map((group, index) => (
          <Reveal
            key={group.id}
            delay={(index % 2) * 100}
            className="rounded-2xl border border-zinc-200 p-5 sm:last:odd:col-span-2 dark:border-zinc-800 dark:bg-card"
          >
            <div className="flex items-center gap-3">
              <IconBox icon={groupIcons[group.id]} />
              <h3 id={group.id} className="min-w-0 font-semibold">
                {group.label}
              </h3>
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
          </Reveal>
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
