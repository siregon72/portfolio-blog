export function OpenSourceBadge({ license }: { license: string }) {
  return (
    <span className="inline-flex shrink-0 items-center rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-xs font-semibold tracking-normal text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950 dark:text-emerald-200">
      오픈 소스 · {license}
    </span>
  );
}
