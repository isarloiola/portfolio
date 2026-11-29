export default function Loading() {
  return (
    <div
      aria-busy="true"
      aria-label="Carregando conteúdo"
      className="mx-auto max-w-6xl space-y-6 px-4 py-20 sm:px-6 lg:px-8"
    >
      <div className="h-5 w-40 animate-pulse rounded bg-surface-elevated" />
      <div className="h-12 w-3/4 animate-pulse rounded-lg bg-surface-elevated" />
      <div className="h-44 w-full animate-pulse rounded-2xl border border-border bg-surface" />
    </div>
  );
}
