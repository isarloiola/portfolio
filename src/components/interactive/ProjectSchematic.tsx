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
          <rect x="8" y="30" width="84" height="90" rx="8" className="fill-surface stroke-border-strong" />
          <text x="50" y="61" textAnchor="middle" className="fill-foreground font-mono text-[9px]">CHATBOT</text>
          <text x="50" y="77" textAnchor="middle" className="fill-foreground font-mono text-[9px]">+ PDF/XML</text>
          <text x="50" y="95" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">NF-e / DANFE</text>

          <path d="M92 75H116" className="animate-flow-dash stroke-accent" strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="104" cy="75" r="3" className="fill-accent" />

          <rect x="116" y="24" width="128" height="102" rx="10" className="fill-surface-elevated stroke-accent" strokeWidth="1.4" />
          <text x="180" y="54" textAnchor="middle" className="fill-accent font-mono text-[10px]">AUTODOCS</text>
          <text x="180" y="72" textAnchor="middle" className="fill-foreground font-mono text-[9px]">Entregas + Docs</text>
          <text x="180" y="89" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">Lê XML/PDF</text>
          <text x="180" y="104" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">Multi-loja · RBAC</text>

          <path d="M244 75H268" className="animate-flow-dash stroke-accent" strokeWidth="1.8" strokeDasharray="4 4" />
          <circle cx="256" cy="75" r="3" className="fill-accent" />

          <rect x="268" y="30" width="84" height="90" rx="8" className="fill-surface stroke-border-strong" />
          <text x="310" y="61" textAnchor="middle" className="fill-foreground font-mono text-[9px]">SAÍDAS</text>
          <text x="310" y="77" textAnchor="middle" className="fill-status-live font-mono text-[9px]">ZIP / PDF</text>
          <text x="310" y="95" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">Forms · WA · Mail</text>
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
          <text x="57" y="115" textAnchor="middle" className="fill-foreground font-mono text-[9px]">TELEGRAM BOT</text>

          <rect x="260" y="20" width="86" height="38" rx="7" className="fill-surface stroke-border-strong" />
          <text x="303" y="43" textAnchor="middle" className="fill-foreground font-mono text-[9px]">API v2 ABERTA</text>

          <rect x="260" y="92" width="86" height="38" rx="7" className="fill-surface stroke-border-strong" />
          <text x="303" y="115" textAnchor="middle" className="fill-foreground font-mono text-[9px]">E-BOOKS &amp; IA</text>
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

      {variant === "orion" ? (
        <svg
          viewBox="0 0 360 150"
          role="img"
          aria-label={`Esquema simplificado do funcionamento: ${title}`}
          className="h-36 w-full"
        >
          <rect x="16" y="18" width="144" height="114" rx="10" className="fill-surface stroke-accent" strokeWidth="1.3" />
          <text x="88" y="44" textAnchor="middle" className="fill-accent font-mono text-[9px]">HERO · PRODUTO</text>
          <rect x="30" y="56" width="116" height="22" rx="4" className="fill-surface-elevated stroke-border" />
          <text x="88" y="70" textAnchor="middle" className="fill-foreground font-mono text-[8px]">ORION VISION EPI</text>
          <rect x="30" y="88" width="70" height="16" rx="4" className="fill-accent-soft stroke-accent" />
          <text x="65" y="99" textAnchor="middle" className="fill-accent font-mono text-[8px]">CTA Ação</text>

          <path d="M160 75H192" className="animate-flow-dash stroke-accent" strokeWidth="1.6" strokeDasharray="4 4" />

          <rect x="192" y="18" width="152" height="50" rx="8" className="fill-surface stroke-border-strong" />
          <text x="268" y="40" textAnchor="middle" className="fill-foreground font-mono text-[9px]">SENSORES &amp; HUD</text>
          <text x="268" y="55" textAnchor="middle" className="fill-foreground-muted font-mono text-[8px]">Narrativa técnica</text>

          <rect x="192" y="82" width="152" height="50" rx="8" className="fill-surface stroke-border-strong" />
          <text x="268" y="104" textAnchor="middle" className="fill-foreground font-mono text-[9px]">SETORES &amp; PLANOS</text>
          <text x="268" y="119" textAnchor="middle" className="fill-status-live font-mono text-[8px]">Landing Responsiva</text>
        </svg>
      ) : null}
    </div>
  );
}
