import { Reveal } from "@/components/Reveal";

export function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <Reveal>
      <h2 className="text-3xl font-semibold tracking-tight text-zinc-950 dark:text-zinc-50">
        {title}
      </h2>
      <p className="mt-3 break-keep text-zinc-500 dark:text-zinc-400">
        {description}
      </p>
    </Reveal>
  );
}
