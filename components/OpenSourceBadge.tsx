import { getMessages, type Locale } from "@/lib/i18n";

export function OpenSourceBadge({ locale }: { locale: Locale }) {
  return (
    <span className="w-fit rounded-full border border-zinc-200 px-4 py-2 text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
      {getMessages(locale).openSource}
    </span>
  );
}
