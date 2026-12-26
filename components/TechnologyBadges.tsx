import { TechnologyIcon } from "@/components/TechnologyIcon";
import { getMessages, type Locale } from "@/lib/i18n";
import { getTechnology } from "@/lib/technologies";
import { cn } from "@/lib/utils";

type TechnologyBadgesProps = {
  technologies: readonly string[];
  locale: Locale;
  className?: string;
};

export function TechnologyBadges({
  technologies,
  locale,
  className,
}: TechnologyBadgesProps) {
  return (
    <ul
      className={cn("flex flex-wrap gap-2", className)}
      aria-label={getMessages(locale).technologies}
    >
      {technologies.map((technology) => {
        const badge = getTechnology(technology);

        return (
          <li
            key={technology}
            className="inline-flex min-h-10 items-center gap-2.5 rounded-xl bg-zinc-100 px-3.5 py-1.5 text-sm font-medium text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100"
          >
            <TechnologyIcon technology={badge} />
            <span>{badge.name}</span>
          </li>
        );
      })}
    </ul>
  );
}
