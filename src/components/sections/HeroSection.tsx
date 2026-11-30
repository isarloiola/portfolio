"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronDown,
  Lock,
  Mail,
  MapPin,
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { Interactive3DOrb } from "@/components/interactive/Interactive3DOrb";
import { Badge } from "@/components/ui/Badge";
import { GitHubIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { buttonVariants } from "@/components/ui/Button";
import { LiveDot } from "@/components/ui/LiveDot";
import { Reveal } from "@/components/ui/Reveal";
import { TiltCard3D } from "@/components/ui/TiltCard3D";
import {
  DEFAULT_WHATSAPP_HREF,
  PRIMARY_EMAIL,
  WHATSAPP_DISPLAY,
} from "@/data/contact";
import { profileData } from "@/data/profile";
import { getFeaturedProject } from "@/data/projects";
import { cn } from "@/lib/cn";
import { getHokageBadgeUrl } from "@/lib/hokage-api";
import { withBasePath } from "@/lib/paths";

const HIGHLIGHT_HREFS = ["#projetos", "/projetos/autodocs-ultimate/", "#ecossistema"];

export function HeroSection() {
  const featured = getFeaturedProject();
  const [activeHighlight, setActiveHighlight] = useState<number>(0);

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-border bg-tech-grid"
    >
      <div
        aria-hidden="true"
        className="bg-ambient-mesh pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-18 sm:pb-20 lg:px-8 lg:pt-22">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 space-y-6 lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 text-xs text-foreground-secondary">
                <LiveDot color="live" />
                <span>{profileData.availabilityBanner}</span>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  {profileData.role}
                </p>
                <h1 className="font-display text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                  {profileData.name}
                </h1>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <blockquote className="border-l-2 border-accent pl-4 font-display text-xl leading-snug font-medium text-foreground sm:text-2xl">
                “{profileData.positioning}”
              </blockquote>
            </Reveal>

            <Reveal delay={0.14}>
              <p className="max-w-2xl text-base leading-relaxed text-foreground-secondary sm:text-lg">
                {profileData.heroDescription}
              </p>
            </Reveal>

            <Reveal delay={0.18}>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={DEFAULT_WHATSAPP_HREF}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "primary", size: "lg" }),
                    "bg-status-live text-white hover:opacity-90",
                  )}
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Conversar no WhatsApp</span>
                </a>

                <a
                  href="#projetos"
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "lg" }),
                    "group/proj",
                  )}
                >
                  <span>Ver projetos</span>
                  <ArrowRight
                    className="h-4 w-4 transition-transform duration-150 group-hover/proj:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>

                <a
                  href="#contato"
                  className={cn(buttonVariants({ variant: "ghost", size: "lg" }))}
                >
                  <span>Enviar mensagem</span>
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.2}>
              <div className="pt-1">
                <a
                  href="https://hokage22b.com/pioneiro?u=hokage22b"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block transition-transform duration-150 hover:-translate-y-0.5"
                  title="Badge ao vivo gerado pela API Hokage22B"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- Badge SVG ao vivo servido pela API Hokage22B */}
                  <img
                    src={getHokageBadgeUrl("hokage22b", "dark")}
                    alt="Passaporte oficial Hokage22B"
                    width={210}
                    height={28}
                    className="h-7 w-auto rounded-md border border-border/70"
                  />
                </a>
              </div>
            </Reveal>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <Reveal delay={0.12}>
              <TiltCard3D tone="accent" className="bg-surface/95 p-5 shadow-sm backdrop-blur-xs sm:p-6">
                <div className="flex items-center gap-4 border-b border-border/80 pb-4">
                  <div className="relative h-18 w-18 shrink-0 overflow-hidden rounded-2xl border-2 border-accent/45 bg-surface-elevated">
                    {/* eslint-disable-next-line @next/next/no-img-element -- Exportação estática com basePath via withBasePath */}
                    <img
                      src={withBasePath(profileData.avatarSrc)}
                      alt={`Foto de perfil de ${profileData.name}`}
                      width={160}
                      height={160}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="font-display text-lg font-semibold text-foreground">
                      {profileData.name}
                    </p>
                    <p className="mt-0.5 flex items-center gap-1.5 text-xs text-foreground-secondary">
                      <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                      <span>{profileData.location}</span>
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      <Badge variant="accent">Sistemas</Badge>
                      <Badge variant="default">Automação</Badge>
                      <Badge variant="default">Web &amp; IA</Badge>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <Interactive3DOrb />
                </div>

                <div className="mt-4 space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-muted">
                    Toque para explorar o que resolvo
                  </p>
                  {profileData.heroHighlights.map((item, idx) => {
                    const isOpen = activeHighlight === idx;
                    const targetHref = HIGHLIGHT_HREFS[idx] ?? "#projetos";
                    return (
                      <div
                        key={item.title}
                        className={cn(
                          "rounded-xl border transition-colors",
                          isOpen
                            ? "border-accent/45 bg-accent-soft/50"
                            : "border-border/80 bg-canvas/50 hover:border-border-strong",
                        )}
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setActiveHighlight(isOpen ? -1 : idx)}
                          className="flex w-full cursor-pointer items-center justify-between gap-2 px-3.5 py-2.5 text-left"
                        >
                          <span className="text-xs font-semibold text-foreground sm:text-sm">
                            {item.title}
                          </span>
                          <ChevronDown
                            className={cn(
                              "h-4 w-4 shrink-0 text-foreground-muted transition-transform duration-150",
                              isOpen && "rotate-180 text-accent",
                            )}
                            aria-hidden="true"
                          />
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen ? (
                            <motion.div
                              initial={{ opacity: 0, height: 0 }}
                              animate={{ opacity: 1, height: "auto" }}
                              exit={{ opacity: 0, height: 0 }}
                              transition={{ duration: 0.18 }}
                              className="overflow-hidden"
                            >
                              <div className="space-y-2 border-t border-border/60 px-3.5 pt-2 pb-3 text-xs text-foreground-secondary">
                                <p className="leading-relaxed">{item.description}</p>
                                <Link
                                  href={targetHref}
                                  className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
                                >
                                  <span>Ver na prática</span>
                                  <ArrowRight className="h-3 w-3" aria-hidden="true" />
                                </Link>
                              </div>
                            </motion.div>
                          ) : null}
                        </AnimatePresence>
                      </div>
                    );
                  })}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-3.5 text-xs">
                  <a
                    href={DEFAULT_WHATSAPP_HREF}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-foreground-secondary transition-colors hover:text-accent"
                  >
                    <WhatsAppIcon className="h-3.5 w-3.5 text-status-live" />
                    <span>{WHATSAPP_DISPLAY}</span>
                  </a>
                  <a
                    href={`mailto:${PRIMARY_EMAIL}`}
                    className="inline-flex items-center gap-1.5 font-medium text-foreground-secondary transition-colors hover:text-accent"
                  >
                    <Mail className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
                    <span>{PRIMARY_EMAIL}</span>
                  </a>
                  <a
                    href="https://github.com/isarloiola"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-foreground-secondary transition-colors hover:text-accent"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </TiltCard3D>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.22}>
          <TiltCard3D tone="blue" className="mt-12 bg-surface/95 p-5 shadow-sm backdrop-blur-xs sm:p-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="space-y-2.5 lg:max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent">Destaque em operação</Badge>
                  <Badge variant="live">
                    <LiveDot color="live" />
                    {featured.statusLabel}
                  </Badge>
                  {featured.confidential ? (
                    <Badge variant="confidential">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      <span>Sistema privado</span>
                    </Badge>
                  ) : null}
                </div>

                <h2 className="font-display text-xl font-semibold text-foreground sm:text-2xl">
                  {featured.title}
                </h2>
                <p className="text-sm leading-relaxed text-foreground-secondary">
                  {featured.summary}
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <Link
                  href={`/projetos/${featured.slug}/`}
                  className={cn(
                    buttonVariants({ variant: "secondary", size: "md" }),
                    "group/feat",
                  )}
                >
                  <span>Conhecer o projeto</span>
                  <ArrowUpRight
                    className="h-4 w-4 text-accent transition-transform duration-150 group-hover/feat:translate-x-0.5 group-hover/feat:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </TiltCard3D>
        </Reveal>
      </div>
    </section>
  );
}
