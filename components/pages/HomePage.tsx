import { Awards } from "@/components/Awards";
import { ContactBanner } from "@/components/ContactBanner";
import { DevIcon } from "@/components/DevIcon";
import { FeaturedProjects } from "@/components/FeaturedProjects";
import ProfileSection from "@/components/ProfileSection";
import type { Locale } from "@/lib/i18n";

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <main className="mx-auto flex w-full max-w-7xl flex-col gap-24 px-6 pt-28 pb-24 sm:gap-32 sm:px-10 sm:pt-40 sm:pb-32">
      <ProfileSection locale={locale} />
      <DevIcon locale={locale} />
      <FeaturedProjects locale={locale} />
      <Awards locale={locale} />
      <ContactBanner locale={locale} />
    </main>
  );
}
