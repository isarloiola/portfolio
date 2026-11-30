"use client";

import {
  PALETTE_OPTIONS,
  usePalette,
} from "@/components/layout/PaletteProvider";
import { useMounted } from "@/hooks/useMounted";
import { cn } from "@/lib/cn";

export function PaletteSwitcher({ className }: { className?: string }) {
  const mounted = useMounted();
  const { palette, setPalette } = usePalette();
  const active = mounted ? palette : "solar";

  return (
    <div
      role="radiogroup"
      aria-label="Escolher paleta de cores"
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border bg-surface/90 p-1",
        className,
      )}
    >
      {PALETTE_OPTIONS.map((option) => {
        const checked = active === option.id;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={checked}
            aria-label={`Paleta ${option.label}`}
            title={option.label}
            onClick={() => setPalette(option.id)}
            className={cn(
              "relative flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition-transform duration-150 hover:scale-110 active:scale-95",
              checked && "ring-2 ring-foreground ring-offset-2 ring-offset-surface",
            )}
          >
            <span
              aria-hidden="true"
              className="h-3.5 w-3.5 rounded-full shadow-xs"
              style={{ backgroundColor: option.swatchColor }}
            />
          </button>
        );
      })}
    </div>
  );
}
