"use client";

import {
  BookOpen,
  ChevronDown,
  Code2,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profileData } from "@/data/profile";
import { cn } from "@/lib/cn";
import {
  FALLBACK_HOKAGE_PASSPORT,
  fetchHokagePassport,
} from "@/lib/hokage-api";
import { withBasePath } from "@/lib/paths";
import type { HokagePassportData } from "@/types/portfolio";

export function HokageShowcaseSection() {
  const [passport, setPassport] = useState<HokagePassportData>(
    FALLBACK_HOKAGE_PASSPORT,
  );
  const [showApiDetails, setShowApiDetails] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetchHokagePassport(controller.signal).then((data) => {
      if (!controller.signal.aborted) {
        setPassport(data);
      }
    });

    return () => controller.abort();
  }, []);

  return (
    <section
      id="ecossistema"
      className="border-b border-border bg-surface/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          index="03"
          eyebrow="Conhecimento & Plataforma Própria"
          title="Hokage22B — Conteúdos práticos e tecnologia aberta"
          description="Além de desenvolver sistemas para empresas, compartilho conhecimento prático sobre Inteligência Artificial e tecnologias digitais no meu portal hokage22b.com."
        />

        <div className="grid gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="live">
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{passport.levelName}</span>
                  </Badge>
                  <span className="font-mono text-[11px] text-foreground-muted">
                    {passport.isLiveFromApi ? "Sincronizado ao vivo" : "Passaporte Digital"}
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-border-strong bg-surface-elevated">
                    {/* eslint-disable-next-line @next/next/no-img-element -- Exportação estática com basePath via withBasePath */}
                    <img
                      src={withBasePath(profileData.avatarSrc)}
                      alt={`Avatar de ${passport.handle}`}
                      width={128}
                      height={128}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      Passaporte {passport.handle}
                    </h3>
                    <p className="text-xs text-foreground-muted">
                      Perfil público no hokage22b.com
                    </p>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-foreground-secondary">
                  {passport.bio}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {passport.socials.instagramUrl ? (
                    <a
                      href={passport.socials.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground-secondary transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <span>Instagram</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                  {passport.socials.youtubeUrl ? (
                    <a
                      href={passport.socials.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground-secondary transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <span>YouTube</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                  {passport.socials.twitterUrl ? (
                    <a
                      href={passport.socials.twitterUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-lg border border-border bg-surface-elevated px-3 py-1.5 text-xs font-medium text-foreground-secondary transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <span>X / Twitter</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-2.5 border-t border-border/80 pt-4">
                <a
                  href={passport.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-2 text-xs font-semibold text-accent-foreground transition-opacity hover:opacity-90"
                >
                  <span>Abrir Passaporte</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
                <a
                  href="https://hokage22b.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:border-border-strong"
                >
                  <span>Visitar portal</span>
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-border bg-surface p-6">
              <div className="space-y-4">
                <div className="flex items-center gap-2">
                  <BookOpen className="h-4 w-4 text-accent" aria-hidden="true" />
                  <h3 className="font-display text-lg font-semibold text-foreground">
                    Guias e materiais publicados
                  </h3>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {passport.products.map((product) => (
                    <a
                      key={product.title}
                      href={product.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex flex-col justify-between rounded-xl border border-border bg-surface-elevated/50 p-4 transition-colors hover:border-accent/50"
                    >
                      <div className="space-y-2">
                        {product.badge ? (
                          <Badge variant="subtle">{product.badge}</Badge>
                        ) : null}
                        <p className="font-display text-sm font-semibold text-foreground group-hover:text-accent">
                          {product.title}
                        </p>
                      </div>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-accent">
                        <span>{product.cta}</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </span>
                    </a>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-border/80 pt-4">
                <button
                  type="button"
                  onClick={() => setShowApiDetails((prev) => !prev)}
                  aria-expanded={showApiDetails}
                  className="flex w-full cursor-pointer items-center justify-between gap-2 text-left text-xs font-medium text-foreground-secondary transition-colors hover:text-foreground"
                >
                  <span className="inline-flex items-center gap-2">
                    <Code2 className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>
                      Para desenvolvedores: esta seção usa minha API aberta (hokage22b.com/construir)
                    </span>
                  </span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 transition-transform duration-200",
                      showApiDetails && "rotate-180 text-accent",
                    )}
                    aria-hidden="true"
                  />
                </button>

                {showApiDetails ? (
                  <div className="mt-3 space-y-2.5 rounded-xl border border-border/80 bg-canvas/80 p-3.5 text-xs text-foreground-secondary">
                    <p className="leading-relaxed">
                      Os dados acima são carregados dinamicamente da API pública que construí em{" "}
                      <span className="font-mono text-foreground">
                        /v1/passaportes?u=hokage22b
                      </span>{" "}
                      (arquitetura zero servidor com CORS liberado, cache em borda e fallback automático).
                    </p>
                    <a
                      href="https://hokage22b.com/construir"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-[11px] text-accent hover:underline"
                    >
                      <span>Explorar documentação e playground em hokage22b.com/construir</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                ) : null}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
