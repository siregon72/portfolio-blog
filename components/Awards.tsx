import { awardCategories, awards } from "@/lib/data/awards";
import { getMessages, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function Awards({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  return (
    <section className="border-b border-zinc-200 pb-5 dark:border-zinc-800">
      <h2 className="font-medium tracking-[0.2em] text-zinc-500 dark:text-zinc-400">
        {t.awards}
      </h2>
      <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-2">
        {awardCategories.map(({ id, label }) => (
          <div
            key={id}
            className="min-w-0 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950"
          >
            <h3 className="text-sm font-semibold text-zinc-900 dark:text-zinc-100">
              {label[locale]}
            </h3>
            <ul
              className="mt-4 space-y-2 md:max-h-80 md:overflow-y-auto"
              aria-label={`${label[locale]} ${t.awardList}`}
            >
              {awards
                .filter((award) => award.category === id)
                .map((award) => (
                  <li
                    key={award.event.ko}
                    className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-zinc-100 pt-3 dark:border-zinc-800"
                  >
                    <div
                      className={cn(
                        "flex min-w-0 gap-3",
                        locale === "ko"
                          ? "flex-[1_1_min-content]"
                          : "flex-[1_1_12rem]",
                      )}
                    >
                      <span className="shrink-0 text-sm font-medium text-zinc-500 dark:text-zinc-400">
                        {award.year}
                      </span>
                      <p className="min-w-0 wrap-break-word break-keep text-sm font-bold text-zinc-700 dark:text-zinc-300">
                        {award.event[locale]}
                      </p>
                    </div>
                    <span className="ml-auto shrink-0 rounded-full bg-zinc-100 px-3 py-1 text-sm font-medium text-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                      {award.award[locale]}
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
