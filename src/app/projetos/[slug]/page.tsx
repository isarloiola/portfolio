import {
  ArrowLeft,
  CheckCircle2,
  ExternalLink,
  Lock,
  ShieldAlert,
} from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HokageApiPlayground } from "@/components/interactive/HokageApiPlayground";
import { HokagePassportCard } from "@/components/interactive/HokagePassportCard";
import { ProjectSchematic } from "@/components/interactive/ProjectSchematic";
import { Badge } from "@/components/ui/Badge";
import { GitHubIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { buttonVariants } from "@/components/ui/Button";
import { DEFAULT_WHATSAPP_HREF } from "@/data/contact";
import { getProjectBySlug, projects } from "@/data/projects";
import { cn } from "@/lib/cn";
import { withBasePath } from "@/lib/paths";
import { SITE_URL } from "@/lib/site-config";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Projeto não encontrado",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/projetos/${project.slug}/`,
    },
    openGraph: {
      title: `${project.title} — Isar Loiola`,
      description: project.summary,
      url: `${SITE_URL}/projetos/${project.slug}/`,
      type: "article",
      locale: "pt_BR",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = projects.findIndex((item) => item.slug === project.slug);
  const previousProject =
    currentIndex > 0 ? projects[currentIndex - 1] : undefined;
  const nextProject =
    currentIndex >= 0 && currentIndex < projects.length - 1
      ? projects[currentIndex + 1]
      : undefined;

  const statusVariant =
    project.status === "em-producao"
      ? "live"
      : project.status === "em-desenvolvimento"
        ? "accent"
        : "default";

  return (
    <article className="py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Navegação estrutural" className="mb-8">
          <Link
            href="/#projetos"
            className="inline-flex items-center gap-2 text-xs font-medium text-foreground-secondary transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Voltar para projetos</span>
          </Link>
        </nav>

        <header className="space-y-4 border-b border-border pb-8">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant={statusVariant}>{project.statusLabel}</Badge>
            <Badge variant="default">{project.categoryLabel}</Badge>
            {project.confidential ? (
              <Badge variant="confidential">
                <Lock className="h-3 w-3" aria-hidden="true" />
                <span>Sistema privado</span>
              </Badge>
            ) : null}
          </div>

          <h1 className="font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="max-w-3xl text-base leading-relaxed text-foreground-secondary sm:text-lg">
            {project.subtitle}
          </p>

          <div className="rounded-xl border border-accent/25 bg-accent-soft/60 px-4 py-3 text-sm text-foreground">
            <strong className="font-semibold text-accent">Na prática: </strong>
            {project.plainBenefit}
          </div>
        </header>

        {project.confidential && project.confidentialityNote ? (
          <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-700 dark:text-amber-300">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
            <p className="leading-relaxed">{project.confidentialityNote}</p>
          </div>
        ) : null}

        <section aria-label="Visualização do projeto" className="mt-8 space-y-2.5">
          <div className="overflow-hidden rounded-2xl border border-border bg-surface p-4 sm:p-6">
            {project.screenshot.src ? (
              /* eslint-disable-next-line @next/next/no-img-element -- Exportação estática com basePath via withBasePath */
              <img
                src={withBasePath(project.screenshot.src)}
                alt={project.screenshot.alt}
                width={1200}
                height={675}
                className="max-h-[460px] w-full rounded-xl object-cover"
              />
            ) : (
              <ProjectSchematic
                variant={project.screenshot.schematicVariant}
                title={project.title}
              />
            )}
          </div>
          <p className="text-xs text-foreground-muted">
            {project.screenshot.caption}
          </p>
        </section>

        <section
          aria-label="O que o projeto resolve"
          className="mt-10 grid gap-5 md:grid-cols-3"
        >
          <div className="rounded-2xl border border-border bg-surface p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
              O problema
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-foreground-secondary">
              {project.problem}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
              O objetivo
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-foreground-secondary">
              {project.objective}
            </p>
          </div>

          <div className="rounded-2xl border border-border bg-surface p-5">
            <h2 className="font-mono text-xs uppercase tracking-wider text-accent">
              Como funciona
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-foreground-secondary">
              {project.solution}
            </p>
          </div>
        </section>

        <section
          aria-label="Recursos e detalhes técnicos"
          className="mt-8 grid gap-6 lg:grid-cols-12"
        >
          <div className="rounded-2xl border border-border bg-surface p-6 lg:col-span-7">
            <h2 className="font-display text-lg font-semibold text-foreground">
              Principais recursos
            </h2>
            <ul className="mt-4 space-y-3">
              {project.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm text-foreground-secondary"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-display text-lg font-semibold text-foreground">
                Detalhes técnicos
              </h2>
              {project.confirmedTechnologies.length > 0 ? (
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.confirmedTechnologies.map((tech) => (
                    <Badge key={tech} variant="accent">
                      {tech}
                    </Badge>
                  ))}
                </div>
              ) : null}
              <p className="mt-3 text-xs leading-relaxed text-foreground-secondary">
                {project.technicalNotes || project.technologyNote}
              </p>

              {project.repoUrl || project.liveUrl || project.apiDocsUrl ? (
                <div className="mt-4 flex flex-wrap gap-3 border-t border-border/80 pt-3">
                  {project.repoUrl ? (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-accent hover:underline"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                      <span>Repositório</span>
                    </a>
                  ) : null}
                  {project.liveUrl ? (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                    >
                      <span>Acessar site</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                  {project.apiDocsUrl ? (
                    <a
                      href={project.apiDocsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                    >
                      <span>API Aberta</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              ) : null}
            </div>

            <div className="rounded-2xl border border-border bg-surface p-6">
              <h2 className="font-display text-lg font-semibold text-foreground">
                Situação atual
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground-secondary">
                {project.currentState}
              </p>
            </div>
          </div>
        </section>

        <section
          aria-label="Acessar ou conversar sobre o projeto"
          className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-border bg-surface-elevated/70 p-6 sm:flex-row sm:items-center"
        >
          <div className="space-y-1">
            <h2 className="font-display text-lg font-semibold text-foreground">
              Quer ver mais ou conversar sobre este projeto?
            </h2>
            <p className="max-w-2xl text-sm text-foreground-secondary">
              {project.demo.note}
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {project.demo.url ? (
              <a
                href={project.demo.url}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(buttonVariants({ variant: "primary", size: "md" }))}
              >
                <span>{project.demo.label}</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <a
                href={DEFAULT_WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "primary", size: "md" }),
                  "bg-status-live text-white hover:opacity-90",
                )}
              >
                <WhatsAppIcon className="h-4 w-4" />
                <span>Conversar no WhatsApp</span>
              </a>
            )}
          </div>
        </section>

        {project.slug === "hokage22b" ? (
          <section
            aria-label="Passaporte e API pública ao vivo"
            className="mt-10 space-y-4"
          >
            <h2 className="font-display text-xl font-semibold text-foreground">
              Experimente ao vivo: Passaporte + API Pública
            </h2>
            <div className="grid items-stretch gap-6 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-6">
                <HokagePassportCard />
              </div>
              <div className="min-w-0 lg:col-span-6">
                <HokageApiPlayground />
              </div>
            </div>
          </section>
        ) : null}

        <nav
          aria-label="Navegação entre projetos"
          className="mt-10 grid gap-4 border-t border-border pt-8 sm:grid-cols-2"
        >
          {previousProject ? (
            <Link
              href={`/projetos/${previousProject.slug}/`}
              className="group rounded-xl border border-border bg-surface p-4 transition-colors hover:border-border-strong"
            >
              <span className="font-mono text-[11px] text-foreground-muted">
                ← Projeto anterior
              </span>
              <p className="mt-1 font-display text-base font-semibold text-foreground group-hover:text-accent">
                {previousProject.title}
              </p>
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projetos/${nextProject.slug}/`}
              className="group rounded-xl border border-border bg-surface p-4 text-right transition-colors hover:border-border-strong"
            >
              <span className="font-mono text-[11px] text-foreground-muted">
                Próximo projeto →
              </span>
              <p className="mt-1 font-display text-base font-semibold text-foreground group-hover:text-accent">
                {nextProject.title}
              </p>
            </Link>
          ) : null}
        </nav>
      </div>
    </article>
  );
}
