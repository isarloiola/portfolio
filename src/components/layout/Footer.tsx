"use client";

import { ArrowUp, Mail, Terminal } from "lucide-react";
import Link from "next/link";
import {
  GitHubIcon,
  MonogramLogo,
  WhatsAppIcon,
} from "@/components/ui/BrandIcons";
import {
  DEFAULT_WHATSAPP_HREF,
  PRIMARY_EMAIL,
  WHATSAPP_DISPLAY,
} from "@/data/contact";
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
                <p className="text-xs text-foreground-muted">
                  {profileData.role} · {profileData.location}
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-foreground-secondary">
              “{profileData.positioning}”
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 text-xs text-foreground-secondary">
              <a
                href={DEFAULT_WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
              >
                <WhatsAppIcon className="h-3.5 w-3.5 text-status-live" />
                <span>{WHATSAPP_DISPLAY}</span>
              </a>
              <a
                href={`mailto:${PRIMARY_EMAIL}`}
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
              >
                <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>{PRIMARY_EMAIL}</span>
              </a>
              <a
                href="https://github.com/isarloiola"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition-colors hover:text-accent"
              >
                <GitHubIcon className="h-3.5 w-3.5" />
                <span>GitHub</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col gap-4 sm:items-end">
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

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  window.dispatchEvent(new CustomEvent("isar:open-dev-mode"))
                }
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground-muted transition-colors hover:border-border-strong hover:text-foreground"
              >
                <Terminal className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Modo Dev</span>
              </button>

              <a
                href="#conteudo-principal"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 text-xs text-foreground-secondary transition-colors hover:border-border-strong hover:text-foreground"
              >
                <ArrowUp className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                <span>Topo</span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-border/80 pt-6 text-xs text-foreground-muted sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {profileData.name}. Todos os direitos reservados.
          </p>
          <p>Portfólio profissional · {profileData.futureDomain}</p>
        </div>
      </div>
    </footer>
  );
}
