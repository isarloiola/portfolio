"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/Button";
import { useMounted } from "@/hooks/useMounted";

export function ThemeToggle() {
  const mounted = useMounted();
  const { resolvedTheme, setTheme } = useTheme();

  const isDark = mounted ? resolvedTheme !== "light" : true;
  const label = isDark ? "Ativar tema claro" : "Ativar tema escuro";

  return (
    <Button
      variant="outline"
      size="icon"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={label}
      title={label}
      className="h-9 w-9 border-border bg-surface/80"
    >
      {mounted ? (
        isDark ? (
          <Sun className="h-4 w-4 text-foreground-secondary" aria-hidden="true" />
        ) : (
          <Moon className="h-4 w-4 text-foreground-secondary" aria-hidden="true" />
        )
      ) : (
        <span className="h-4 w-4" aria-hidden="true" />
      )}
    </Button>
  );
}
