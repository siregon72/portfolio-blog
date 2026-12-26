import Image from "next/image";
import { ImageIcon } from "lucide-react";
import { getMessages, type Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

type ProjectVisualProps = {
  image: string | null;
  alt: string;
  locale: Locale;
  unoptimized?: boolean;
  aspectRatio?: number;
  sizes?: string;
  className?: string;
};

export function ProjectVisual({
  image,
  alt,
  locale,
  unoptimized,
  aspectRatio,
  sizes = "(min-width: 1280px) 1200px, (min-width: 640px) calc(100vw - 80px), calc(100vw - 48px)",
  className,
}: ProjectVisualProps) {
  return (
    <div
      className={cn(
        "relative aspect-video overflow-hidden border border-zinc-200 bg-zinc-100 dark:border-zinc-800 dark:bg-zinc-900",
        className,
      )}
      style={aspectRatio ? { aspectRatio } : undefined}
    >
      {image ? (
        <Image
          src={image}
          alt={alt}
          unoptimized={unoptimized}
          fill
          sizes={sizes}
          className="object-cover"
        />
      ) : (
        <div
          role="img"
          aria-label={alt}
          className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-zinc-400 dark:text-zinc-600"
        >
          <span className="flex size-12 items-center justify-center rounded-2xl bg-white shadow-sm dark:bg-zinc-950">
            <ImageIcon aria-hidden="true" className="size-5" />
          </span>
          <p className="text-sm font-medium">
            {getMessages(locale).missingImage}
          </p>
        </div>
      )}
    </div>
  );
}
