import { TechnologyIcon } from "@/components/TechnologyIcon";
import { getMessages, type Locale } from "@/lib/i18n";
import { getTechnology } from "@/lib/technologies";
import { cn } from "@/lib/utils";

type TechnologyBadgesProps = {
  technologies: readonly string[];
  locale: Locale;
  compact?: boolean;
  className?: string;
};

export function TechnologyBadges({
  technologies,
  locale,
  compact = false,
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
            className={cn(
              "inline-flex items-center bg-zinc-100 font-medium text-zinc-900 dark:bg-zinc-900 dark:text-zinc-100",
              compact
                ? "min-h-7 gap-1.5 rounded-lg px-2.5 text-xs"
                : "min-h-10 gap-2.5 rounded-xl px-3.5 py-1.5 text-sm",
            )}
          >
            {(!compact || badge.icon) && (
              <TechnologyIcon
                technology={badge}
                size={compact ? 14 : undefined}
              />
            )}
            <span>{badge.name}</span>
          </li>
        );
      })}
    </ul>
  );
}
