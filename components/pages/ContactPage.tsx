import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { ExternalLink } from "@/components/ExternalLink";
import { PageHeading } from "@/components/PageHeading";
import { getMessages, type Locale } from "@/lib/i18n";
import { profileLinks } from "@/lib/navigation";

export function ContactPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  return (
    <main className="mx-auto w-full max-w-7xl px-6 pb-15 pt-28 sm:px-10 sm:pb-28 sm:pt-40">
      <PageHeading title="Contact" description={t.contactIntro} />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2">
        {profileLinks.map(({ label, href, icon }) => (
          <li key={label}>
            <ExternalLink
              href={href}
              className="group flex items-center gap-4 rounded-2xl border border-zinc-200 p-5 transition-colors hover:bg-zinc-50 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none dark:border-zinc-800 dark:hover:bg-zinc-900"
            >
              <Image
                src={icon}
                alt=""
                width={24}
                height={24}
                className="size-6 dark:invert"
              />
              <span className="min-w-0">
                <span className="block text-sm text-zinc-500 dark:text-zinc-400">
                  {label}
                </span>
                <span className="block font-medium">
                  {label === "GitHub" ? "siregon72" : t.name}
                </span>
              </span>
              <ArrowUpRight
                aria-hidden="true"
                className="ml-auto size-4 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </ExternalLink>
          </li>
        ))}
      </ul>
    </main>
  );
}
