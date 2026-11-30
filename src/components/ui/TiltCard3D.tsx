"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { MouseEvent, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type CardTone = "accent" | "blue" | "amber" | "emerald";

interface TiltCard3DProps {
  children: ReactNode;
  className?: string;
  tone?: CardTone;
  disabled?: boolean;
}

const GLARE_COLOR: Record<CardTone, string> = {
  accent: "var(--accent-soft)",
  blue: "rgba(59, 130, 246, 0.14)",
  amber: "rgba(245, 158, 11, 0.14)",
  emerald: "rgba(16, 185, 129, 0.14)",
};

const BORDER_GLOW: Record<CardTone, string> = {
  accent: "hover:border-accent/50",
  blue: "hover:border-blue-500/50",
  amber: "hover:border-amber-500/50",
  emerald: "hover:border-emerald-500/50",
};

export function TiltCard3D({
  children,
  className,
  tone = "accent",
  disabled = false,
}: TiltCard3DProps) {
  const prefersReducedMotion = useReducedMotion();
  const isTouchOnly =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(pointer: coarse)").matches;

  const tiltDisabled = disabled || Boolean(prefersReducedMotion) || isTouchOnly;

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });

  const rotateX = useTransform(smoothY, [0, 1], [3.6, -3.6]);
  const rotateY = useTransform(smoothX, [0, 1], [-3.6, 3.6]);
  const glareX = useTransform(smoothX, [0, 1], [0, 100]);
  const glareY = useTransform(smoothY, [0, 1], [0, 100]);
  const glareBg = useMotionTemplate`radial-gradient(380px circle at ${glareX}% ${glareY}%, ${GLARE_COLOR[tone]}, transparent 65%)`;

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (tiltDisabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / Math.max(rect.width, 1));
    mouseY.set((event.clientY - rect.top) / Math.max(rect.height, 1));
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div style={{ perspective: 1100 }} className="h-full min-w-0 max-w-full">
      <motion.div
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={
          tiltDisabled
            ? undefined
            : {
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
              }
        }
        className={cn(
          "relative h-full min-w-0 overflow-hidden rounded-2xl border border-border bg-surface transition-colors duration-200 active:scale-[0.995]",
          BORDER_GLOW[tone],
          className,
        )}
      >
        {!tiltDisabled ? (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0"
            style={{ background: glareBg }}
          />
        ) : null}
        <div className="relative z-10 h-full min-w-0">{children}</div>
      </motion.div>
    </div>
  );
}
