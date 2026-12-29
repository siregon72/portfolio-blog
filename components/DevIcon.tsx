import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { getMessages, type Locale } from "@/lib/i18n";
import { skillGroups } from "@/lib/data/skills";

export function DevIcon({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  return (
    <section>
      <SectionHeading title={t.skills} description={t.skillsIntro} />
      <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-5">
        {skillGroups.map((group, index) => (
          <Reveal
            key={group.id}
            delay={index * 60}
            className="border-t border-zinc-200 pt-3 dark:border-zinc-800"
          >
            <h3
              id={group.id}
              className="text-xs font-medium text-zinc-500 lg:min-h-10 dark:text-zinc-400"
            >
              {group.label}
            </h3>
            <ul
              className="mt-2 text-sm leading-7 text-zinc-800 dark:text-zinc-200"
              aria-labelledby={group.id}
            >
              {group.skills.map((skill) => (
                <li key={skill.name}>{skill.name}</li>
              ))}
            </ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
