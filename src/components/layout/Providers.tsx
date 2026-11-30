"use client";

import { MotionConfig } from "motion/react";
import { ThemeProvider } from "next-themes";
import type { ReactNode } from "react";
import { PaletteProvider } from "@/components/layout/PaletteProvider";

interface ProvidersProps {
  children: ReactNode;
}

export function Providers({ children }: ProvidersProps) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="dark"
      enableSystem
      disableTransitionOnChange
    >
      <PaletteProvider>
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </PaletteProvider>
    </ThemeProvider>
  );
}
