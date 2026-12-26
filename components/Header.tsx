import Link from "next/link";
import { LanguageLink } from "@/components/LanguageLink";
import { MainNav } from "@/components/MainNav";
import { ModeToggle } from "@/components/ModeToggle";
import { getMessages, localePath, type Locale } from "@/lib/i18n";

export function Header({ locale }: { locale: Locale }) {
  return (
    <header className="fixed top-0 z-50 flex w-full items-center justify-center bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-b px-4 py-3 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:px-10">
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
