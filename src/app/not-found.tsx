import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export default function NotFoundPage() {
  return (
    <section className="mx-auto flex min-h-[65vh] max-w-3xl flex-col items-start justify-center px-4 py-20 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        Erro 404
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
        Página não encontrada
      </h1>
      <p className="mt-4 text-base leading-relaxed text-foreground-secondary">
        O endereço solicitado não existe ou foi movido. Retorne à página inicial ou navegue pelos projetos publicados.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "primary", size: "md" }))}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar para o início</span>
        </Link>
        <Link
          href="/#projetos"
          className={cn(buttonVariants({ variant: "secondary", size: "md" }))}
        >
          <span>Ver projetos</span>
        </Link>
      </div>
    </section>
  );
}
