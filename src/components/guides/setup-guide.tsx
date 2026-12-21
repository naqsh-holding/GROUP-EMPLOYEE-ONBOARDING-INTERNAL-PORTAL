export function SetupGuide({
  index,
  title,
  summary,
  steps,
  stepsLabel,
}: {
  index: number;
  title: string;
  summary: string;
  steps: readonly string[];
  stepsLabel: string;
}) {
  return (
    <article className="rounded-2xl bg-card p-5 sm:p-6">
      <p className="text-xs font-medium text-muted-foreground">
        {String(index + 1).padStart(2, "0")}
      </p>
      <h2 className="mt-2 text-lg font-semibold text-foreground">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">{summary}</p>
      <p className="mt-5 text-xs font-medium tracking-[0.14em] text-muted-foreground uppercase">
        {stepsLabel}
      </p>
      <ol className="mt-3 space-y-3">
        {steps.map((step, stepIndex) => (
          <li key={step} className="flex gap-3 text-sm leading-6 text-foreground">
            <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-full bg-white text-xs font-medium text-muted-foreground ring-1 ring-border">
              {stepIndex + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>
    </article>
  );
}
