import type { SchematicVariant } from "@/types/portfolio";

interface ProjectSchematicProps {
  variant: SchematicVariant;
  title: string;
}

export function ProjectSchematic({ variant, title }: ProjectSchematicProps) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-border bg-canvas/80 p-3">
      <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-foreground-muted">
        <span>Fluxo em operação</span>
        <span>{variant}</span>
      </div>

      {variant === "autodocs" ? (
        <svg
          viewBox="0 0 360 150"
          role="img"
          aria-label={`Esquema simplificado do funcionamento: ${title}`}
          className="h-36 w-full"
        >
          <rect x="8" y="30" width="82" height="90" rx="8" className="fill-surface stroke-border-strong" />
          <text x="49" y="61" textAnchor="middle" className="fill-foreground font-mono text-[9px]">AGENDA</text>
          <text x="49" y="77" textAnchor="middle" className="fill-foreground font-mono text-[9px]">+ PDFs</text>
          <text x="49" y="95" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">DANFE / Proposta</text>

          <path d="M90 75H116" className="animate-flow-dash stroke-accent" strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="103" cy="75" r="3" className="fill-accent" />

          <rect x="116" y="24" width="128" height="102" rx="10" className="fill-surface-elevated stroke-accent" strokeWidth="1.4" />
          <text x="180" y="54" textAnchor="middle" className="fill-accent font-mono text-[10px]">AUTODOCS</text>
          <text x="180" y="72" textAnchor="middle" className="fill-foreground font-mono text-[9px]">Entregas + Docs</text>
          <text x="180" y="89" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">Lê PDF e preenche</text>
          <text x="180" y="104" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">Multi-loja · RBAC</text>

          <path d="M244 75H270" className="animate-flow-dash stroke-accent" strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="257" cy="75" r="3" className="fill-accent" />

          <rect x="270" y="30" width="82" height="90" rx="8" className="fill-surface stroke-border-strong" />
          <text x="311" y="61" textAnchor="middle" className="fill-foreground font-mono text-[9px]">SAÍDAS</text>
          <text x="311" y="77" textAnchor="middle" className="fill-status-live font-mono text-[9px]">ZIP / PDF</text>
          <text x="311" y="95" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">Forms · WA · Mail</text>
        </svg>
      ) : null}

      {variant === "hokage" ? (
        <svg
          viewBox="0 0 360 150"
          role="img"
          aria-label={`Esquema simplificado do funcionamento: ${title}`}
          className="h-36 w-full"
        >
          <circle cx="180" cy="75" r="32" className="fill-surface-elevated stroke-accent" strokeWidth="1.5" />
          <text x="180" y="72" textAnchor="middle" className="fill-accent font-mono text-[10px]">HOKAGE22B</text>
          <text x="180" y="86" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">Portal no ar</text>

          <path
            d="M100 40L152 62M100 110L152 88M260 40L208 62M260 110L208 88"
            className="animate-flow-dash stroke-accent"
            strokeWidth="1.3"
            strokeDasharray="4 4"
          />

          <rect x="14" y="20" width="86" height="38" rx="7" className="fill-surface stroke-border-strong" />
          <text x="57" y="43" textAnchor="middle" className="fill-foreground font-mono text-[9px]">PASSAPORTE</text>

          <rect x="14" y="92" width="86" height="38" rx="7" className="fill-surface stroke-border-strong" />
          <text x="57" y="115" textAnchor="middle" className="fill-foreground font-mono text-[9px]">E-BOOKS &amp; IA</text>

          <rect x="260" y="20" width="86" height="38" rx="7" className="fill-surface stroke-border-strong" />
          <text x="303" y="43" textAnchor="middle" className="fill-foreground font-mono text-[9px]">API ABERTA</text>

          <rect x="260" y="92" width="86" height="38" rx="7" className="fill-surface stroke-border-strong" />
          <text x="303" y="115" textAnchor="middle" className="fill-foreground font-mono text-[9px]">PI NETWORK</text>
        </svg>
      ) : null}

      {variant === "cpd" ? (
        <svg
          viewBox="0 0 360 150"
          role="img"
          aria-label={`Esquema simplificado do funcionamento: ${title}`}
          className="h-36 w-full"
        >
          <rect x="12" y="22" width="102" height="48" rx="8" className="fill-surface stroke-border-strong" />
          <text x="63" y="44" textAnchor="middle" className="fill-foreground font-mono text-[9px]">ATALHOS TI</text>
          <text x="63" y="59" textAnchor="middle" className="fill-status-live font-mono text-[8px]">Status ao vivo</text>

          <rect x="12" y="82" width="102" height="48" rx="8" className="fill-surface stroke-border-strong" />
          <text x="63" y="104" textAnchor="middle" className="fill-foreground font-mono text-[9px]">MURAL &amp; RAMAIS</text>
          <text x="63" y="119" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">Equipe interna</text>

          <path
            d="M114 46H142M114 106H142M218 46H246M218 106H246"
            className="animate-flow-dash stroke-accent"
            strokeWidth="1.4"
            strokeDasharray="4 4"
          />

          <rect x="142" y="32" width="76" height="86" rx="10" className="fill-surface-elevated stroke-accent" strokeWidth="1.4" />
          <text x="180" y="71" textAnchor="middle" className="fill-accent font-mono text-[10px]">CPD</text>
          <text x="180" y="87" textAnchor="middle" className="fill-foreground font-mono text-[9px]">CORE</text>

          <rect x="246" y="22" width="102" height="48" rx="8" className="fill-surface stroke-border-strong" />
          <text x="297" y="44" textAnchor="middle" className="fill-foreground font-mono text-[9px]">CEP &amp; CNPJ</text>
          <text x="297" y="59" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">Consulta rápida</text>

          <rect x="246" y="82" width="102" height="48" rx="8" className="fill-surface stroke-border-strong" />
          <text x="297" y="104" textAnchor="middle" className="fill-foreground font-mono text-[9px]">COLA RÁPIDA</text>
          <text x="297" y="119" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">Rede local</text>
        </svg>
      ) : null}
    </div>
  );
}
