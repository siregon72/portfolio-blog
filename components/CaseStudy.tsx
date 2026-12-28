import { Reveal } from "@/components/Reveal";
import type { ReactNode } from "react";

export function AnalysisSection({
  id,
  number,
  title,
  children,
}: {
  id: string;
  number: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <Reveal as="section" aria-labelledby={`${id}-heading`}>
      <p className="font-mono text-xs tracking-[0.18em] text-zinc-500 dark:text-zinc-400">
        {number}
      </p>
      <h2
        id={`${id}-heading`}
        className="mt-4 text-2xl font-semibold tracking-tight sm:text-3xl"
      >
        {title}
      </h2>
      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-10">
        {children}
      </div>
    </Reveal>
  );
}

export function CodeBlock({
  label,
  children,
}: {
  label: string;
  children: string;
}) {
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border border-zinc-200 bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900/50">
      <p className="border-b border-zinc-200 px-4 py-2 text-xs text-zinc-500 dark:border-zinc-800 dark:text-zinc-400">
        {label}
      </p>
      <pre className="overflow-x-auto p-4 font-mono text-xs leading-6 text-zinc-800 sm:text-sm dark:text-zinc-200">
        <code>{children}</code>
      </pre>
    </div>
  );
}
