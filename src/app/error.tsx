"use client";

import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <section className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-start justify-center px-4 py-20 sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">
        Estado de erro
      </p>
      <h1 className="mt-3 font-display text-3xl font-bold text-foreground">
        Algo não saiu como esperado
      </h1>
      <p className="mt-3 text-sm leading-relaxed text-foreground-secondary">
        Ocorreu uma falha inesperada ao renderizar esta visualização. Você pode tentar novamente ou retornar à página inicial.
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button onClick={reset} variant="primary">
          Tentar novamente
        </Button>
        <Link
          href="/"
          className={cn(buttonVariants({ variant: "secondary", size: "md" }))}
        >
          Ir para o início
        </Link>
      </div>
    </section>
  );
}
