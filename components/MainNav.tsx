"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { getMessages, localePath, type Locale } from "@/lib/i18n";
import { navigationItems } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export function MainNav({ locale }: { locale: Locale }) {
  const pathname = usePathname();

  return (
    <nav aria-label={getMessages(locale).mainMenu} className="flex sm:gap-1">
      {navigationItems.map(({ label, path }) => {
        const href = localePath(locale, path);
        const isCurrent =
          pathname === href ||
          (path !== "/" && pathname.startsWith(`${href}/`));

        return (
          <Link
            key={path}
            href={href}
            aria-current={isCurrent ? "page" : undefined}
            className={cn(
              "rounded-lg px-2 py-1.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring max-[359px]:px-1 max-[359px]:text-[13px] sm:px-3",
              isCurrent
                ? "bg-zinc-100 text-zinc-950 dark:bg-primary/15 dark:text-primary"
                : "text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-zinc-50",
            )}
          >
            {label}
          </Link>
        );
      })}
    </nav>
  );
}
