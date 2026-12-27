import Image from "next/image";
import type { LucideIcon } from "lucide-react";

export function IconBox({ icon: Icon }: { icon: LucideIcon | string }) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 dark:bg-primary/15 dark:text-primary">
      {typeof Icon === "string" ? (
        <Image
          src={Icon}
          alt=""
          width={20}
          height={20}
          className="size-5 dark:invert"
        />
      ) : (
        <Icon aria-hidden="true" className="size-5" />
      )}
    </span>
  );
}
