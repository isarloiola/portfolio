import type { SchematicVariant } from "@/types/portfolio";

interface ProjectSchematicProps {
  variant: SchematicVariant;
  title: string;
}

export function ProjectSchematic({ variant, title }: ProjectSchematicProps) {
  return (
    <div className="relative overflow-hidden rounded-lg border border-border bg-canvas/80 p-3">
      <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.12em] text-foreground-muted">
        <span>Diagrama Conceitual</span>
        <span>{variant}</span>
      </div>

      {variant === "entregas" ? (
        <svg
          viewBox="0 0 360 150"
          role="img"
          aria-label={`Esquema conceitual de fluxo: ${title}`}
          className="h-36 w-full"
        >
          <rect x="8" y="42" width="88" height="62" rx="8" className="fill-surface stroke-border-strong" strokeWidth="1.2" />
          <text x="52" y="69" textAnchor="middle" className="fill-foreground font-mono text-[10px]">OPERAÇÃO</text>
          <text x="52" y="86" textAnchor="middle" className="fill-foreground-muted font-mono text-[9px]">Agenda / Fila</text>

          <path d="M96 73H134" className="stroke-accent" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="115" cy="73" r="3" className="fill-accent" />

          <rect x="134" y="28" width="96" height="90" rx="10" className="fill-surface-elevated stroke-accent" strokeWidth="1.4" />
          <text x="182" y="57" textAnchor="middle" className="fill-accent font-mono text-[10px]">CAMPO</text>
          <text x="182" y="75" textAnchor="middle" className="fill-foreground font-mono text-[9px]">Entregador</text>
          <text x="182" y="92" textAnchor="middle" className="fill-foreground-muted font-mono text-[9px]">Checklists</text>

          <path d="M230 73H264" className="stroke-accent" strokeWidth="1.5" strokeDasharray="3 3" />
          <circle cx="247" cy="73" r="3" className="fill-accent" />

          <rect x="264" y="42" width="88" height="62" rx="8" className="fill-surface stroke-border-strong" strokeWidth="1.2" />
          <text x="308" y="69" textAnchor="middle" className="fill-foreground font-mono text-[10px]">REGISTRO</text>
          <text x="308" y="86" textAnchor="middle" className="fill-status-live font-mono text-[9px]">Etapa concluída</text>
        </svg>
      ) : null}

      {variant === "marcenaria" ? (
        <svg
          viewBox="0 0 360 150"
          role="img"
          aria-label={`Esquema conceitual de gestão: ${title}`}
          className="h-36 w-full"
        >
          <rect x="10" y="20" width="102" height="108" rx="8" className="fill-surface stroke-border-strong" strokeWidth="1.2" />
          <text x="61" y="46" textAnchor="middle" className="fill-foreground font-mono text-[10px]">CLIENTES</text>
          <rect x="22" y="58" width="78" height="16" rx="4" className="fill-surface-elevated stroke-border" />
          <rect x="22" y="80" width="78" height="16" rx="4" className="fill-surface-elevated stroke-border" />
          <rect x="22" y="102" width="54" height="14" rx="4" className="fill-accent-soft stroke-accent" />

          <path d="M112 74H130" className="stroke-border-strong" strokeWidth="1.5" />

          <rect x="130" y="20" width="102" height="108" rx="8" className="fill-surface stroke-accent" strokeWidth="1.3" />
          <text x="181" y="46" textAnchor="middle" className="fill-accent font-mono text-[10px]">ORÇAMENTOS</text>
          <rect x="142" y="58" width="78" height="24" rx="4" className="fill-surface-elevated stroke-border" />
          <rect x="142" y="88" width="78" height="28" rx="4" className="fill-accent-soft stroke-accent" />

          <path d="M232 74H250" className="stroke-border-strong" strokeWidth="1.5" />

          <rect x="250" y="20" width="100" height="108" rx="8" className="fill-surface stroke-border-strong" strokeWidth="1.2" />
          <text x="300" y="46" textAnchor="middle" className="fill-foreground font-mono text-[10px]">PRODUÇÃO</text>
          <rect x="262" y="58" width="76" height="14" rx="4" className="fill-surface-elevated stroke-border" />
          <rect x="262" y="78" width="76" height="14" rx="4" className="fill-surface-elevated stroke-border" />
          <rect x="262" y="98" width="76" height="14" rx="4" className="fill-status-live/20 stroke-status-live" />
        </svg>
      ) : null}

      {variant === "hokage" ? (
        <svg
          viewBox="0 0 360 150"
          role="img"
          aria-label={`Esquema conceitual de ecossistema: ${title}`}
          className="h-36 w-full"
        >
          <circle cx="180" cy="75" r="32" className="fill-surface-elevated stroke-accent" strokeWidth="1.5" />
          <text x="180" y="72" textAnchor="middle" className="fill-accent font-mono text-[10px]">HOKAGE22B</text>
          <text x="180" y="86" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">Ecossistema</text>

          <path d="M98 40L152 62M98 110L152 88M262 40L208 62M262 110L208 88" className="stroke-border-strong" strokeWidth="1.3" strokeDasharray="3 3" />

          <rect x="16" y="20" width="84" height="38" rx="7" className="fill-surface stroke-border-strong" />
          <text x="58" y="43" textAnchor="middle" className="fill-foreground font-mono text-[9px]">WEB3 CORE</text>

          <rect x="16" y="92" width="84" height="38" rx="7" className="fill-surface stroke-border-strong" />
          <text x="58" y="115" textAnchor="middle" className="fill-foreground font-mono text-[9px]">PI NETWORK</text>

          <rect x="260" y="20" width="84" height="38" rx="7" className="fill-surface stroke-border-strong" />
          <text x="302" y="43" textAnchor="middle" className="fill-foreground font-mono text-[9px]">TOKENIZAÇÃO</text>

          <rect x="260" y="92" width="84" height="38" rx="7" className="fill-surface stroke-border-strong" />
          <text x="302" y="115" textAnchor="middle" className="fill-foreground font-mono text-[9px]">PRODUTOS</text>
        </svg>
      ) : null}

      {variant === "autodocs" ? (
        <svg
          viewBox="0 0 360 150"
          role="img"
          aria-label={`Esquema conceitual de automação documental: ${title}`}
          className="h-36 w-full"
        >
          <rect x="12" y="34" width="74" height="82" rx="8" className="fill-surface stroke-border-strong" />
          <text x="49" y="66" textAnchor="middle" className="fill-foreground font-mono text-[9px]">ENTRADA</text>
          <text x="49" y="83" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">Documentos</text>

          <path d="M86 75H114" className="stroke-accent" strokeWidth="1.5" />

          <rect x="114" y="34" width="124" height="82" rx="8" className="fill-surface-elevated stroke-accent" strokeWidth="1.4" />
          <text x="176" y="62" textAnchor="middle" className="fill-accent font-mono text-[10px]">AUTODOCS</text>
          <text x="176" y="79" textAnchor="middle" className="fill-foreground font-mono text-[9px]">Validação &amp; Parse</text>
          <text x="176" y="96" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">Regras de Fluxo</text>

          <path d="M238 75H266" className="stroke-accent" strokeWidth="1.5" />

          <rect x="266" y="34" width="82" height="82" rx="8" className="fill-surface stroke-border-strong" />
          <text x="307" y="66" textAnchor="middle" className="fill-foreground font-mono text-[9px]">SAÍDA</text>
          <text x="307" y="83" textAnchor="middle" className="fill-status-live font-mono text-[8px]">Padronizada</text>
        </svg>
      ) : null}
    </div>
  );
}
