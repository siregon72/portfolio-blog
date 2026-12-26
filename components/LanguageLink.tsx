"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { buttonVariants } from "@/components/ui/button";
import { switchLocalePath, type Locale } from "@/lib/i18n";

export function LanguageLink({ locale }: { locale: Locale }) {
  const pathname = usePathname();
  const target = locale === "ko" ? "en" : "ko";

  return (
    <Link
      href={switchLocalePath(pathname)}
      lang={target}
      hrefLang={target}
      className={buttonVariants({ variant: "outline" })}
    >
      {target === "en" ? "English" : "한국어"}
    </Link>
  );
}
