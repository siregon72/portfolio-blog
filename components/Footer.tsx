import Link from "next/link";
import { ExternalLink } from "@/components/ExternalLink";
import { getMessages, localePath, type Locale } from "@/lib/i18n";
import { navigationItems, profileLinks } from "@/lib/navigation";

const linkStyle =
  "rounded-sm transition-colors outline-none hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-ring dark:hover:text-zinc-50";

export function Footer({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  return (
    <footer className="mx-auto mt-auto w-full max-w-7xl px-6 sm:px-10">
      <div className="flex flex-col gap-4 border-t py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between dark:text-zinc-400">
        <p>© 2026 {t.name}</p>
        <nav
          aria-label={t.footerMenu}
          className="flex flex-wrap gap-x-5 gap-y-2"
        >
          {navigationItems.map(({ label, path }) => (
            <Link
              key={path}
              href={localePath(locale, path)}
              className={linkStyle}
            >
              {label}
            </Link>
          ))}
          {profileLinks.map(({ label, href }) => (
            <ExternalLink key={label} href={href} className={linkStyle}>
              {label}
            </ExternalLink>
          ))}
        </nav>
      </div>
    </footer>
  );
}
