import { getMessages, type Locale } from "@/lib/i18n";

export function BlogPage({ locale }: { locale: Locale }) {
  return (
    <main className="mx-auto w-full max-w-7xl px-6 pb-15 pt-28 sm:px-10 sm:pb-28 sm:pt-40">
      <h1 className="text-2xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
        Blog
      </h1>
      <p className="mt-8 rounded-xl border border-dashed border-zinc-300 px-6 py-16 text-center text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
        {getMessages(locale).noPosts}
      </p>
    </main>
  );
}
