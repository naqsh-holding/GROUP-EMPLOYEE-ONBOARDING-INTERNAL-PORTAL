export function PolicyBook({
  index,
  title,
  paragraphs,
}: {
  index: number;
  title: string;
  paragraphs: readonly string[];
}) {
  return (
    <article className="rounded-2xl bg-card p-5 sm:p-6">
      <p className="text-xs font-medium text-muted-foreground">
        {String(index + 1).padStart(2, "0")}
      </p>
      <h2 className="mt-2 text-lg font-semibold text-foreground">{title}</h2>
      <div className="mt-4 space-y-3">
        {paragraphs.map((paragraph) => (
          <p
            key={paragraph}
            className="text-sm leading-7 text-muted-foreground"
          >
            {paragraph}
          </p>
        ))}
      </div>
    </article>
  );
}
