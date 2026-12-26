import { skillGroups } from "@/lib/data/skills";
import { TechnologyBadges } from "@/components/TechnologyBadges";

export function DevIcon() {
  return (
    <section className="border-b border-zinc-200 pb-5 dark:border-zinc-800">
      <h2 className="font-medium tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
        기술
      </h2>
      <div className="mt-5 space-y-4">
        {skillGroups.map((group) => (
          <div
            key={group.id}
            className="grid gap-3 sm:grid-cols-[4rem_1fr] sm:items-center"
          >
            <h3 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">
              {group.label}
            </h3>
            <TechnologyBadges
              technologies={group.technologies}
              label={`${group.label} 기술`}
            />
          </div>
        ))}
      </div>
    </section>
  );
}
