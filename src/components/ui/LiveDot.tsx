import { cn } from "@/lib/cn";

interface LiveDotProps {
  color?: "live" | "amber" | "accent";
  className?: string;
}

export function LiveDot({ color = "live", className }: LiveDotProps) {
  const palette =
    color === "amber"
      ? { ping: "bg-amber-400/75", dot: "bg-amber-500" }
      : color === "accent"
        ? { ping: "bg-accent/75", dot: "bg-accent" }
        : { ping: "bg-status-live/75", dot: "bg-status-live" };

  return (
    <span
      className={cn("relative inline-flex h-2 w-2 shrink-0", className)}
      aria-hidden="true"
    >
      <span
        className={cn(
          "absolute inline-flex h-full w-full animate-ping rounded-full opacity-70 motion-reduce:animate-none",
          palette.ping,
        )}
      />
      <span
        className={cn("relative inline-flex h-2 w-2 rounded-full", palette.dot)}
      />
    </span>
  );
}
