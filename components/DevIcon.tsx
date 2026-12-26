import Image from "next/image";
import { skillGroups, type Skill } from "@/lib/data/skills";
import { cn } from "@/lib/utils";

export function DevIcon() {
  return (
    <section className="border-b border-zinc-200 pb-8 dark:border-zinc-800">
      <h2 className="font-medium tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
        기술
      </h2>
      <div className="mt-6 grid gap-x-10 gap-y-8 lg:grid-cols-2">
        {skillGroups.map((group) => (
          <div key={group.id}>
            <h3
              id={group.id}
              className="text-base font-semibold text-zinc-900 dark:text-zinc-100"
            >
              {group.label}
            </h3>
            <ul
              className="mt-3 flex flex-wrap gap-2"
              aria-labelledby={group.id}
            >
              {group.skills.map((skill) => (
                <li key={skill.name}>
                  <SkillBadge skill={skill} />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function SkillBadge({ skill }: { skill: Skill }) {
  return (
    <span
      style={{ backgroundColor: skill.color }}
      className={cn(
        "inline-flex h-9 items-center gap-2.5 px-3.5 text-xs font-bold tracking-[0.12em] uppercase ring-1 ring-white/10 ring-inset",
        skill.darkText ? "text-zinc-950" : "text-white",
      )}
    >
      {skill.icon && (
        <Image
          src={`/icons/mono/${skill.icon}.svg`}
          alt=""
          width={16}
          height={16}
          className={cn("size-4", !skill.darkText && "invert")}
        />
      )}
      {skill.name}
    </span>
  );
}
