import { PageHeading } from "@/components/PageHeading";
import { getMessages, type Locale } from "@/lib/i18n";

export function BlogPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  return (
    <main className="mx-auto w-full max-w-6xl px-6 pb-15 pt-28 sm:px-10 sm:pb-28 sm:pt-40">
      <PageHeading title="Blog" description={t.blogIntro} />
      <p className="rise [--delay:120ms] mt-12 rounded-2xl border border-dashed border-zinc-300 px-6 py-16 text-center text-zinc-500 dark:border-zinc-700 dark:text-zinc-400">
        {t.noPosts}
      </p>
    </main>
  );
}
