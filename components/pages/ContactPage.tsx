import { ArrowUpRight, Mail, MapPin, type LucideIcon } from "lucide-react";
import { ExternalLink } from "@/components/ExternalLink";
import { IconBox } from "@/components/IconBox";
import { PageHeading } from "@/components/PageHeading";
import { getMessages, type Locale } from "@/lib/i18n";
import { email, profileLinks } from "@/lib/navigation";
import { cn } from "@/lib/utils";

const cardStyle =
  "flex h-full items-center gap-4 rounded-2xl border border-zinc-200 p-5 dark:border-zinc-800 dark:bg-card";
const linkStyle =
  "group transition-[translate,background-color,box-shadow] duration-300 hover:bg-zinc-50 hover:shadow-md motion-safe:hover:-translate-y-0.5 focus-visible:ring-2 focus-visible:ring-ring focus-visible:outline-none dark:hover:bg-zinc-900";

export function ContactPage({ locale }: { locale: Locale }) {
  const t = getMessages(locale);

  return (
    <main className="mx-auto w-full max-w-6xl px-6 pb-15 pt-28 sm:px-10 sm:pb-28 sm:pt-40">
      <PageHeading title="Contact" description={t.contactIntro} />
      <ul className="rise [--delay:120ms] mt-12 grid gap-4 sm:grid-cols-2">
        <li>
          <a href={`mailto:${email}`} className={cn(cardStyle, linkStyle)}>
            <CardContent icon={Mail} label={t.email} value={email} />
            <LinkArrow />
          </a>
        </li>
        <li>
          <div className={cardStyle}>
            <CardContent icon={MapPin} label={t.location} value={t.country} />
          </div>
        </li>
        {profileLinks.map(({ label, href, icon }) => (
          <li key={label}>
            <ExternalLink href={href} className={cn(cardStyle, linkStyle)}>
              <CardContent
                icon={icon}
                label={label}
                value={label === "GitHub" ? "siregon72" : t.name}
              />
              <LinkArrow />
            </ExternalLink>
          </li>
        ))}
      </ul>
    </main>
  );
}

function CardContent({
  icon,
  label,
  value,
}: {
  icon: LucideIcon | string;
  label: string;
  value: string;
}) {
  return (
    <>
      <IconBox icon={icon} />
      <span className="min-w-0">
        <span className="block text-sm text-zinc-500 dark:text-zinc-400">
          {label}
        </span>
        <span className="block font-medium wrap-anywhere">{value}</span>
      </span>
    </>
  );
}

function LinkArrow() {
  return (
    <ArrowUpRight
      aria-hidden="true"
      className="ml-auto size-4 shrink-0 text-zinc-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
    />
  );
}
