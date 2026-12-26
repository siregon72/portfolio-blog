import Link from "next/link";
import { LanguageLink } from "@/components/LanguageLink";
import { ModeToggle } from "@/components/ModeToggle";
import { getMessages, localePath, type Locale } from "@/lib/i18n";

export function Header({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  return (
    <header className="fixed top-0 z-50 flex w-full items-center justify-center bg-background/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between border-b px-6 py-3 sm:px-10">
        <nav
          aria-label={t.mainMenu}
          className="flex items-center gap-5 font-semibold"
        >
          <Link
            href={localePath(locale, "/")}
            className="rounded-sm outline-none transition-opacity hover:opacity-60 focus-visible:ring-2 focus-visible:ring-ring"
          >
            sihoon
          </Link>
          <Link
            href={localePath(locale, "/projects")}
            className="rounded-sm outline-none transition-opacity hover:opacity-60 focus-visible:ring-2 focus-visible:ring-ring"
          >
            Projects
          </Link>
        </nav>
        <div className="flex items-center gap-2">
          <LanguageLink locale={locale} />
          <ModeToggle label={t.toggleTheme} />
        </div>
      </div>
    </header>
  );
}
