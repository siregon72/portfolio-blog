import Link from "next/link";
import { LanguageLink } from "@/components/LanguageLink";
import { MainNav } from "@/components/MainNav";
import { ModeToggle } from "@/components/ModeToggle";
import { getMessages, localePath, type Locale } from "@/lib/i18n";

export function Header({ locale }: { locale: Locale }) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 sm:top-5 sm:px-6">
      <div className="mx-auto flex w-full max-w-3xl items-center justify-between border-b bg-background/80 px-4 py-3 backdrop-blur-xl sm:grid sm:grid-cols-[1fr_auto_1fr] sm:rounded-2xl sm:border sm:pl-5 dark:bg-card/85">
        <Link
          href={localePath(locale, "/")}
          className="hidden justify-self-start rounded-sm font-semibold outline-none transition-opacity hover:opacity-60 focus-visible:ring-2 focus-visible:ring-ring sm:block"
        >
          sihoon
        </Link>
        <MainNav locale={locale} />
        <div className="flex items-center gap-1 justify-self-end sm:gap-2">
          <LanguageLink locale={locale} />
          <ModeToggle label={getMessages(locale).toggleTheme} />
        </div>
      </div>
    </header>
  );
}
