import { ArrowRight, ArrowUpRight, CheckCircle2, Lock, Mail, MapPin } from "lucide-react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import {
  GitHubIcon,
  WhatsAppIcon,
} from "@/components/ui/BrandIcons";
import { buttonVariants } from "@/components/ui/Button";
import { LiveDot } from "@/components/ui/LiveDot";
import { Reveal, StaggerContainer, StaggerItem } from "@/components/ui/Reveal";
import {
  DEFAULT_WHATSAPP_HREF,
  PRIMARY_EMAIL,
  WHATSAPP_DISPLAY,
} from "@/data/contact";
import { profileData } from "@/data/profile";
import { getFeaturedProject } from "@/data/projects";
import { cn } from "@/lib/cn";
import { withBasePath } from "@/lib/paths";

export function HeroSection() {
  const featured = getFeaturedProject();

  return (
    <section
      id="inicio"
      className="relative overflow-hidden border-b border-border bg-tech-grid"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,var(--accent-soft),transparent_62%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 sm:pt-18 sm:pb-20 lg:px-8 lg:pt-22">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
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
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <div className="rounded-2xl border border-border bg-surface/95 p-5 shadow-sm backdrop-blur-xs sm:p-6">
                <div className="flex items-center gap-4 border-b border-border/80 pb-5">
                  <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-border-strong bg-surface-elevated">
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
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      <Badge variant="accent">Sistemas</Badge>
                      <Badge variant="default">Automação</Badge>
                      <Badge variant="default">Web &amp; IA</Badge>
                    </div>
                  </div>
                </div>

                <div className="mt-4 space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-foreground-muted">
                    O que eu resolvo na prática
                  </p>
                  <StaggerContainer className="space-y-3">
                    {profileData.heroHighlights.map((item) => (
                      <StaggerItem key={item.title}>
                        <div className="flex items-start gap-2.5">
                          <CheckCircle2
                            className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="text-sm font-medium text-foreground">
                              {item.title}
                            </p>
                            <p className="text-xs leading-relaxed text-foreground-secondary">
                              {item.description}
                            </p>
                          </div>
                        </div>
                      </StaggerItem>
                    ))}
                  </StaggerContainer>
                </div>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-border/80 pt-4 text-xs">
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
              </div>
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.22}>
          <div className="mt-12 rounded-2xl border border-border bg-surface/95 p-5 shadow-sm backdrop-blur-xs sm:p-6">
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
                  className={cn(buttonVariants({ variant: "secondary", size: "md" }))}
                >
                  <span>Conhecer o projeto</span>
                  <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
