import { Reveal } from "@/components/motion/reveal";

export function PageHeader({
  eyebrow,
  title,
  description,
  actions,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-4 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl space-y-2">
        {eyebrow ? (
          <Reveal>
            <p className="text-xs font-medium tracking-[0.16em] text-muted-foreground uppercase">
              {eyebrow}
            </p>
          </Reveal>
        ) : null}
        <Reveal delay={70}>
          <h1 className="text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
            {title}
          </h1>
        </Reveal>
        {description ? (
          <Reveal delay={140}>
            <p className="text-sm leading-6 text-muted-foreground sm:text-base">
              {description}
            </p>
          </Reveal>
        ) : null}
      </div>
      {actions ? (
        <Reveal delay={180}>
          <div className="flex items-center gap-2">{actions}</div>
        </Reveal>
      ) : null}
    </div>
  );
}
