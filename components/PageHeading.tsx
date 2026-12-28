export function PageHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="rise">
      <h1 className="text-4xl font-semibold tracking-tight text-zinc-950 sm:text-5xl dark:text-zinc-50">
        {title}
      </h1>
      <p className="mt-4 text-lg leading-8 break-keep text-zinc-500 dark:text-zinc-400">
        {description}
      </p>
    </div>
  );
}
