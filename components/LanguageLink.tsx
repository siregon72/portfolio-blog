"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { switchLocalePath, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

export function LanguageLink({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const target = locale === "ko" ? "en" : "ko";

  return (
    <Link
      href={switchLocalePath(pathname)}
      lang={target}
      hrefLang={target}
      aria-label={target === "en" ? "English" : "한국어"}
      className={cn(buttonVariants({ variant: "outline" }))}
    >
      <span className="sm:hidden">{target.toUpperCase()}</span>
      <span className="hidden sm:inline">
        {target === "en" ? "English" : "한국어"}
      </span>
    </Link>
  );
}
