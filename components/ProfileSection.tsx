import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ExternalLink } from "@/components/ExternalLink";
import { buttonVariants } from "@/components/ui/button";
import { getMessages, localePath, type Locale } from "@/lib/i18n";
import { profileLinks } from "@/lib/navigation";
import { cn } from "@/lib/utils";

export default function ProfileSection({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  return (
    <section className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
      <div className="min-w-0">
        <p className="text-lg font-medium text-zinc-500 sm:text-xl dark:text-zinc-400">
          {t.greeting}
        </p>
        <h1 className="mt-3 text-4xl leading-tight font-bold tracking-tight text-balance break-keep sm:text-6xl">
          <span className="bg-linear-to-r from-zinc-950 to-zinc-950/40 box-decoration-clone bg-clip-text text-transparent dark:from-white dark:to-white/40">
            {t.jobTitle}
          </span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-balance break-keep text-zinc-600 dark:text-zinc-400">
          {t.intro}
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href={localePath(locale, "/projects")}
            className={cn(buttonVariants(), "h-11 gap-2 rounded-xl px-5")}
          >
            {t.viewProjects}
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link
            href={localePath(locale, "/contact")}
            className={cn(
              buttonVariants({ variant: "outline" }),
              "h-11 rounded-xl px-5",
            )}
          >
            {t.getInTouch}
          </Link>
        </div>
      </div>

      <div className="flex items-center gap-4 rounded-3xl sm:gap-5 border border-zinc-200 p-4 lg:w-76 lg:flex-col lg:items-stretch lg:gap-4 dark:border-zinc-800">
        <div className="relative aspect-3/4 w-28 shrink-0 overflow-hidden rounded-2xl bg-zinc-100 sm:w-36 lg:aspect-square lg:w-full dark:bg-zinc-900">
          <Image
            src="/profile/profile.jpg"
            alt={t.profilePhoto}
            fill
            sizes="(min-width: 1024px) 272px, (min-width: 640px) 144px, 112px"
            preload
            className="object-cover object-[50%_70%]"
          />
        </div>
        <div className="min-w-0">
          <p className="text-lg font-semibold">{t.name}</p>
          <p className="mt-2 flex items-center gap-1.5 text-xs leading-5 break-keep text-zinc-500 dark:text-zinc-400">
            <Image
              src="/icons/gbsw.webp"
              alt=""
              width={20}
              height={20}
              className="size-5 shrink-0 rounded-md"
            />
            <span className="min-w-0">{t.school}</span>
          </p>
          <div className="mt-3 flex flex-wrap gap-x-4">
            {profileLinks.map(({ label, href, icon }) => (
              <ExternalLink
                key={label}
                href={href}
                className="group inline-flex min-h-8 items-center gap-1.5 rounded-md text-sm text-zinc-500 transition-colors hover:text-zinc-950 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none dark:text-zinc-400 dark:hover:text-zinc-50"
              >
                <Image
                  src={icon}
                  alt=""
                  width={20}
                  height={20}
                  className="size-5 dark:invert"
                />
                {label}
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-3.5 opacity-60 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                />
              </ExternalLink>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
