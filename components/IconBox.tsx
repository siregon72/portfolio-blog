import type { LucideIcon } from "lucide-react";

export function IconBox({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-zinc-100 text-zinc-700 dark:bg-zinc-900 dark:text-zinc-300">
      <Icon aria-hidden="true" className="size-5" />
    </span>
  );
}
