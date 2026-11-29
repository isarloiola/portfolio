import { ArrowUp } from "lucide-react";
import Link from "next/link";
import { MonogramLogo } from "@/components/ui/BrandIcons";
import { navigationSections } from "@/data/navigation";
import { profileData } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-border bg-surface/50">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-md space-y-3">
            <div className="flex items-center gap-3">
              <MonogramLogo className="h-8 w-8" />
              <div>
                <p className="font-display text-base font-semibold text-foreground">
                  {profileData.name}
                </p>
                <p className="font-mono text-xs text-foreground-muted">
                  {profileData.role}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-foreground-secondary">
              “{profileData.positioning}”
            </p>
          </div>

          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <nav aria-label="Links do rodapé" className="flex flex-wrap gap-x-5 gap-y-2">
              {navigationSections.map((section) => (
                <Link
                  key={section.id}
                  href={section.href}
                  className="text-sm text-foreground-secondary transition-colors hover:text-foreground"
                >
                  {section.label}
                </Link>
              ))}
            </nav>

            <a
              href="#conteudo-principal"
              className="inline-flex w-fit items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground-secondary transition-colors hover:border-border-strong hover:text-foreground"
            >
              <ArrowUp className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
              <span>Topo</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-border/80 pt-6 font-mono text-xs text-foreground-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profileData.name}. Arquitetura estática em Next.js.
          </p>
          <p>Domínio planejado: {profileData.futureDomain}</p>
        </div>
      </div>
    </footer>
  );
}
