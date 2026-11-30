import type { SchematicVariant } from "@/types/portfolio";

interface ProjectSchematicProps {
  variant: SchematicVariant;
  title: string;
}

export function ProjectSchematic({ variant, title }: ProjectSchematicProps) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-border bg-canvas/80 p-3">
      <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-foreground-muted">
        <span>Como funciona</span>
        <span>{variant}</span>
      </div>

      {variant === "entregas" ? (
        <svg
          viewBox="0 0 360 150"
          role="img"
          aria-label={`Esquema simplificado do funcionamento: ${title}`}
          className="h-36 w-full"
        >
          <rect x="8" y="42" width="88" height="62" rx="8" className="fill-surface stroke-border-strong" strokeWidth="1.2" />
          <text x="52" y="69" textAnchor="middle" className="fill-foreground font-mono text-[10px]">AGENDA</text>
          <text x="52" y="86" textAnchor="middle" className="fill-foreground-muted font-mono text-[9px]">Entregas do dia</text>

          <path d="M96 73H134" className="stroke-accent" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="115" cy="73" r="3" className="fill-accent" />

          <rect x="134" y="28" width="96" height="90" rx="10" className="fill-surface-elevated stroke-accent" strokeWidth="1.4" />
          <text x="182" y="57" textAnchor="middle" className="fill-accent font-mono text-[10px]">EQUIPE</text>
          <text x="182" y="75" textAnchor="middle" className="fill-foreground font-mono text-[9px]">Entregador</text>
          <text x="182" y="92" textAnchor="middle" className="fill-foreground-muted font-mono text-[9px]">Conferências</text>

          <path d="M230 73H264" className="stroke-accent" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="247" cy="73" r="3" className="fill-accent" />

          <rect x="264" y="42" width="88" height="62" rx="8" className="fill-surface stroke-border-strong" strokeWidth="1.2" />
          <text x="308" y="69" textAnchor="middle" className="fill-foreground font-mono text-[10px]">REGISTRO</text>
          <text x="308" y="86" textAnchor="middle" className="fill-status-live font-mono text-[9px]">Tudo em ordem</text>
        </svg>
      ) : null}

      {variant === "autodocs" ? (
        <svg
          viewBox="0 0 360 150"
          role="img"
          aria-label={`Esquema simplificado do funcionamento: ${title}`}
          className="h-36 w-full"
        >
          <rect x="12" y="34" width="76" height="82" rx="8" className="fill-surface stroke-border-strong" />
          <text x="50" y="66" textAnchor="middle" className="fill-foreground font-mono text-[9px]">PDF / NOTA</text>
          <text x="50" y="83" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">Envio simples</text>

          <path d="M88 75H116" className="stroke-accent" strokeWidth="1.5" />

          <rect x="116" y="34" width="124" height="82" rx="8" className="fill-surface-elevated stroke-accent" strokeWidth="1.4" />
          <text x="178" y="62" textAnchor="middle" className="fill-accent font-mono text-[10px]">AUTODOCS</text>
          <text x="178" y="79" textAnchor="middle" className="fill-foreground font-mono text-[9px]">Lê e preenche</text>
          <text x="178" y="96" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">Sem digitação manual</text>

          <path d="M240 75H268" className="stroke-accent" strokeWidth="1.5" />

          <rect x="268" y="34" width="80" height="82" rx="8" className="fill-surface stroke-border-strong" />
          <text x="308" y="66" textAnchor="middle" className="fill-foreground font-mono text-[9px]">ARQUIVOS</text>
          <text x="308" y="83" textAnchor="middle" className="fill-status-live font-mono text-[8px]">Prontos (.zip)</text>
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

          <path d="M100 40L152 62M100 110L152 88M260 40L208 62M260 110L208 88" className="stroke-border-strong" strokeWidth="1.3" strokeDasharray="3 3" />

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

          <path d="M114 46H142M114 106H142M218 46H246M218 106H246" className="stroke-border-strong" strokeWidth="1.3" />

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
