import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const badgeVariants = cva(
  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-medium tracking-tight",
  {
    variants: {
      variant: {
        default:
          "border-border bg-surface-elevated text-foreground-secondary",
        accent:
          "border-accent/30 bg-accent-soft text-accent",
        live:
          "border-status-live/30 bg-status-live/10 text-status-live",
        subtle:
          "border-border/70 bg-transparent text-foreground-muted",
        confidential:
          "border-amber-500/30 bg-amber-500/10 text-amber-600 dark:text-amber-400",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {}

export function Badge({ className, variant, ...props }: BadgeProps) {
  return <span className={cn(badgeVariants({ variant }), className)} {...props} />;
}
