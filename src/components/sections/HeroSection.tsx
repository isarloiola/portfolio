import { ArrowRight, ArrowUpRight, Lock, Terminal } from "lucide-react";
import Link from "next/link";
import { SystemsTopologyCanvas } from "@/components/interactive/SystemsTopologyCanvas";
import { Badge } from "@/components/ui/Badge";
import { buttonVariants } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { profileData } from "@/data/profile";
import { getFeaturedProject } from "@/data/projects";
import { cn } from "@/lib/cn";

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

      <div className="relative mx-auto max-w-6xl px-4 pt-14 pb-16 sm:px-6 sm:pt-20 sm:pb-20 lg:px-8 lg:pt-24">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="space-y-6 lg:col-span-7">
            <Reveal>
              <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/90 px-3.5 py-1.5 font-mono text-xs text-foreground-secondary">
                <span
                  className="h-2 w-2 rounded-full bg-status-live"
                  aria-hidden="true"
                />
                <span>{profileData.availabilityBanner}</span>
              </div>
            </Reveal>

            <Reveal delay={0.05}>
              <div className="space-y-2">
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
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
                  href="#projetos"
                  className={cn(buttonVariants({ variant: "primary", size: "lg" }))}
                >
                  <span>Explorar projetos</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href="#contato"
                  className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
                >
                  <span>Entrar em contato</span>
                </a>

                <a
                  href="#terminal"
                  className={cn(buttonVariants({ variant: "ghost", size: "lg" }))}
                >
                  <Terminal className="h-4 w-4 text-accent" aria-hidden="true" />
                  <span className="font-mono text-xs">Console</span>
                </a>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-5">
            <Reveal delay={0.12}>
              <SystemsTopologyCanvas />
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.22}>
          <div className="mt-12 rounded-2xl border border-border bg-surface/95 p-5 shadow-sm backdrop-blur-xs sm:p-6">
            <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="space-y-2.5 lg:max-w-3xl">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="accent">Projeto em destaque</Badge>
                  <Badge variant="live">
                    <span
                      className="h-1.5 w-1.5 rounded-full bg-status-live"
                      aria-hidden="true"
                    />
                    {featured.statusLabel}
                  </Badge>
                  {featured.confidential ? (
                    <Badge variant="confidential">
                      <Lock className="h-3 w-3" aria-hidden="true" />
                      <span>Operação corporativa confidencial</span>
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
                  <span>Estudo do projeto</span>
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
