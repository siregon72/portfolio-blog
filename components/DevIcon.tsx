import { skillGroups, type Skill } from "@/lib/data/skills";

export function DevIcon() {
  return (
    <section className="border-b border-zinc-200 pb-8 dark:border-zinc-800">
      <h2 className="font-medium tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
        기술
      </h2>
      <div className="mt-6 space-y-5 sm:space-y-4">
        {skillGroups.map((group) => (
          <div key={group.id} className="grid gap-2 sm:grid-cols-[12rem_1fr]">
            <h3
              id={group.id}
              className="text-sm text-zinc-500 sm:pt-1.5 dark:text-zinc-400"
            >
              {group.label}
            </h3>
            <ul className="flex flex-wrap gap-2" aria-labelledby={group.id}>
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="flex items-center gap-2 rounded-lg bg-zinc-100 px-3 py-1.5 text-sm font-medium text-zinc-800 dark:bg-zinc-900 dark:text-zinc-200"
                >
                  {skill.logo && <SkillLogo logo={skill.logo} />}
                  <span
                    className={skill.logo?.wordmark ? "sr-only" : undefined}
                  >
                    {skill.name}
                  </span>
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
