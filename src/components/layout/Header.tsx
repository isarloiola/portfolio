"use client";

import { motion } from "motion/react";
import { Menu, Terminal } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useMemo, useState } from "react";
import { DevModeModal } from "@/components/interactive/DevModeModal";
import { MobileNav } from "@/components/layout/MobileNav";
import { PaletteSwitcher } from "@/components/layout/PaletteSwitcher";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { MonogramLogo } from "@/components/ui/BrandIcons";
import { Button } from "@/components/ui/Button";
import { navigationSections } from "@/data/navigation";
import { useActiveSection } from "@/hooks/useActiveSection";
import { cn } from "@/lib/cn";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/" || pathname === "";
  const sectionIds = useMemo(() => navigationSections.map((s) => s.id), []);
  const observedActive = useActiveSection(sectionIds, "inicio");
  const activeId = isHome
    ? observedActive
    : pathname?.startsWith("/projetos")
      ? "projetos"
      : "";

  const handleOpenDevMode = () => {
    window.dispatchEvent(new CustomEvent("isar:open-dev-mode"));
  };

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border/80 bg-canvas/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="group flex items-center gap-3 rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent"
          >
            <MonogramLogo className="h-8 w-8 transition-transform duration-200 group-hover:scale-105" />
            <div className="flex flex-col">
              <span className="font-display text-sm font-semibold tracking-tight text-foreground">
                Isar Loiola
              </span>
              <span className="text-[11px] text-foreground-muted">
                Sistemas &amp; Soluções
              </span>
            </div>
          </Link>

          <nav aria-label="Navegação principal" className="hidden items-center gap-1 lg:flex">
            {navigationSections.map((section) => {
              const isActive = activeId === section.id;
              return (
                <Link
                  key={section.id}
                  href={section.href}
                  aria-current={isActive ? "true" : undefined}
                  className={cn(
                    "relative rounded-md px-3 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-foreground"
                      : "text-foreground-secondary hover:text-foreground",
                  )}
                >
                  <span>{section.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{ type: "spring", stiffness: 360, damping: 32 }}
                      className="absolute right-2 bottom-0.5 left-2 h-[2px] rounded-full bg-accent"
                    />
                  ) : null}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <PaletteSwitcher className="hidden md:inline-flex" />

            <Button
              variant="ghost"
              size="sm"
              onClick={handleOpenDevMode}
              className="hidden sm:inline-flex"
              aria-label="Abrir Modo Dev com terminal interativo"
              title="Atalho para área técnica / console"
            >
              <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span className="font-mono text-xs">Modo Dev</span>
            </Button>

            <ThemeToggle />

            <Button
              variant="outline"
              size="icon"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu de navegação"
              aria-expanded={mobileOpen}
              className="h-9 w-9 lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </header>

      <MobileNav
        open={mobileOpen}
        onClose={() => setMobileOpen(false)}
        sections={navigationSections}
        activeId={activeId}
        onOpenDevMode={handleOpenDevMode}
      />

      <DevModeModal />
    </>
  );
}
