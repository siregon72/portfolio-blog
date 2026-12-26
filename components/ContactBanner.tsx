import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { getMessages, localePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function ContactBanner({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  return (
    <section className="flex flex-col gap-6 rounded-3xl border border-zinc-200 bg-zinc-50 p-8 sm:flex-row sm:items-center sm:justify-between sm:p-12 dark:border-zinc-800 dark:bg-zinc-900/40">
      <div>
        <h2 className="text-2xl font-semibold tracking-tight break-keep sm:text-3xl">
          {t.contactTitle}
        </h2>
        <p className="mt-3 break-keep text-zinc-500 dark:text-zinc-400">
          {t.contactInvite}
        </p>
      </div>
      <Link
        href={localePath(locale, "/contact")}
        className={cn(
          buttonVariants(),
          "h-11 gap-2 self-start rounded-xl px-5 sm:self-auto",
        )}
      >
        {t.getInTouch}
        <ArrowRight aria-hidden="true" />
      </Link>
    </section>
  );
}
