import { Trophy } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { IconBox } from "@/components/IconBox";
import { SectionHeading } from "@/components/SectionHeading";
import { awardCategories, awards } from "@/lib/data/awards";
import { getMessages, type Locale } from "@/lib/i18n";

export function Awards({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  return (
    <section>
      <SectionHeading title={t.awards} description={t.awardsIntro} />
      <ul className="mt-8 grid gap-4 sm:grid-cols-2">
        {awards.map(({ event, award, year, category }, index) => (
          <Reveal
            as="li"
            key={event.ko}
            delay={(index % 2) * 100}
            className="flex gap-3 rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800 dark:bg-card"
          >
            <IconBox icon={Trophy} />
            <div className="min-w-0">
              <p className="font-semibold">{award[locale]}</p>
              <p className="mt-1 text-sm leading-6 wrap-break-word break-keep text-zinc-600 dark:text-zinc-400">
                {event[locale]}
              </p>
              <p className="mt-2 text-xs text-zinc-500">
                {year} ·{" "}
                {
                  awardCategories.find(({ id }) => id === category)?.label[
                    locale
                  ]
                }
              </p>
            </div>
          </Reveal>
        ))}
      </ul>
    </section>
  );
}
