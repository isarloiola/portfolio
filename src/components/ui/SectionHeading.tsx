import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  className?: string;
}

export function SectionHeading({
  index,
  eyebrow,
  title,
  description,
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-10 max-w-3xl space-y-3", className)}>
      <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.16em] text-accent">
        <span>{index}</span>
        <span aria-hidden="true" className="h-px w-6 bg-border-strong" />
        <span className="text-foreground-muted">{eyebrow}</span>
      </div>
      <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-foreground-secondary sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
