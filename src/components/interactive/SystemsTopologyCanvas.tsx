"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "next-themes";
import { useMounted } from "@/hooks/useMounted";
import { cn } from "@/lib/cn";

interface TopologyNode {
  id: string;
  label: string;
  shortLabel: string;
  xRatio: number;
  yRatio: number;
  summary: string;
  role: string;
}

const TOPOLOGY_NODES: TopologyNode[] = [
  {
    id: "core",
    label: "Engenharia de Sistemas",
    shortLabel: "Sistemas",
    xRatio: 0.5,
    yRatio: 0.48,
    role: "Núcleo arquitetural",
    summary:
      "Modelagem modular, contratos tipados e foco em estabilidade para aplicações reais.",
  },
  {
    id: "operacao",
    label: "Operação em Campo",
    shortLabel: "Operação",
    xRatio: 0.2,
    yRatio: 0.26,
    role: "Uso real",
    summary:
      "Sistemas internos desenhados a partir da rotina real de equipes e concessionárias.",
  },
  {
    id: "automacao",
    label: "Automação & Docs",
    shortLabel: "Automação",
    xRatio: 0.82,
    yRatio: 0.25,
    role: "Fluxo contínuo",
    summary:
      "Processamento estruturado de documentos e eliminação de gargalos manuais.",
  },
  {
    id: "ia",
    label: "IA Aplicada",
    shortLabel: "IA & Dados",
    xRatio: 0.23,
    yRatio: 0.77,
    role: "Pesquisa prática",
    summary:
      "Apoio contextual à decisão, extração e automação assistida com previsibilidade.",
  },
  {
    id: "web3",
    label: "Web3 & Ecossistemas",
    shortLabel: "Web3 / Lab",
    xRatio: 0.8,
    yRatio: 0.76,
    role: "Exploração",
    summary:
      "Arquiteturas digitais conectando produtos, tokenização e Pi Network.",
  },
];

const EDGES: Array<[number, number]> = [
  [0, 1],
  [0, 2],
  [0, 3],
  [0, 4],
  [1, 2],
  [3, 4],
  [1, 3],
  [2, 4],
];

export function SystemsTopologyCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: 0.5,
    y: 0.5,
    active: false,
  });

  const [selectedId, setSelectedId] = useState<string>("core");
  const selectedIdRef = useRef<string>("core");
  const mounted = useMounted();
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    selectedIdRef.current = selectedId;
  }, [selectedId]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) {
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return;
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const isDark = !mounted || resolvedTheme !== "light";
    const colors = {
      edge: isDark ? "rgba(161, 168, 184, 0.20)" : "rgba(67, 76, 94, 0.18)",
      edgeActive: isDark ? "rgba(56, 189, 248, 0.55)" : "rgba(2, 132, 199, 0.55)",
      nodeBg: isDark ? "#111216" : "#ffffff",
      nodeBorder: isDark ? "#323747" : "#c5cedb",
      accent: isDark ? "#38bdf8" : "#0284c7",
      text: isDark ? "#f4f5f7" : "#0e1116",
      muted: isDark ? "#8b94a7" : "#556075",
    };

    let width = container.clientWidth || 440;
    let height = 270;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let animationFrameId = 0;
    let isVisible = true;
    let startTime = performance.now();

    const resize = () => {
      width = container.clientWidth || 440;
      height = 270;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
    };

    resize();

    const draw = (now: number) => {
      const elapsed = prefersReducedMotion ? 0 : (now - startTime) * 0.001;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const positions = TOPOLOGY_NODES.map((node, index) => {
        const driftX = prefersReducedMotion ? 0 : Math.sin(elapsed * 0.8 + index * 1.4) * 5;
        const driftY = prefersReducedMotion ? 0 : Math.cos(elapsed * 0.7 + index * 1.1) * 4;
        const px = node.xRatio * width + driftX;
        const py = node.yRatio * height + driftY;

        if (!pointerRef.current.active || prefersReducedMotion) {
          return { x: px, y: py };
        }

        const dx = pointerRef.current.x * width - px;
        const dy = pointerRef.current.y * height - py;
        const dist = Math.hypot(dx, dy);
        const pull = dist < 140 ? (1 - dist / 140) * 8 : 0;
        return {
          x: px + (dist > 0 ? (dx / dist) * pull : 0),
          y: py + (dist > 0 ? (dy / dist) * pull : 0),
        };
      });

      const activeIndex = TOPOLOGY_NODES.findIndex(
        (n) => n.id === selectedIdRef.current,
      );

      for (let i = 0; i < EDGES.length; i++) {
        const pair = EDGES[i];
        if (!pair) continue;
        const [aIdx, bIdx] = pair;
        const a = positions[aIdx];
        const b = positions[bIdx];
        if (!a || !b) continue;

        const isConnected = aIdx === activeIndex || bIdx === activeIndex;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = isConnected ? colors.edgeActive : colors.edge;
        ctx.lineWidth = isConnected ? 1.5 : 1;
        ctx.stroke();

        if (!prefersReducedMotion && isConnected) {
          const t = (elapsed * 0.45 + i * 0.17) % 1;
          const sx = a.x + (b.x - a.x) * t;
          const sy = a.y + (b.y - a.y) * t;
          ctx.beginPath();
          ctx.arc(sx, sy, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = colors.accent;
          ctx.fill();
        }
      }

      for (let i = 0; i < TOPOLOGY_NODES.length; i++) {
        const node = TOPOLOGY_NODES[i];
        const pos = positions[i];
        if (!node || !pos) continue;
        const isSelected = node.id === selectedIdRef.current;

        if (isSelected) {
          ctx.beginPath();
          ctx.arc(pos.x, pos.y, 18, 0, Math.PI * 2);
          ctx.strokeStyle = colors.edgeActive;
          ctx.lineWidth = 1;
          ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(pos.x, pos.y, isSelected ? 10 : 7, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? colors.accent : colors.nodeBg;
        ctx.fill();
        ctx.strokeStyle = isSelected ? colors.accent : colors.nodeBorder;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.font = "500 11px ui-monospace, SFMono-Regular, Menlo, monospace";
        ctx.fillStyle = isSelected ? colors.text : colors.muted;
        ctx.textAlign = "center";
        ctx.fillText(node.shortLabel, pos.x, pos.y + 24);
      }

      if (!prefersReducedMotion && isVisible) {
        animationFrameId = window.requestAnimationFrame(draw);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.some((entry) => entry.isIntersecting);
        isVisible = visible;
        window.cancelAnimationFrame(animationFrameId);
        if (visible) {
          startTime = performance.now();
          animationFrameId = window.requestAnimationFrame(draw);
        }
      },
      { threshold: 0.05 },
    );

    observer.observe(container);
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    draw(performance.now());

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, [mounted, resolvedTheme]);

  const activeNode =
    TOPOLOGY_NODES.find((node) => node.id === selectedId) ?? TOPOLOGY_NODES[0]!;

  return (
    <div className="rounded-2xl border border-border bg-surface/90 p-4 shadow-sm backdrop-blur-xs sm:p-5">
      <div className="mb-3 flex items-center justify-between border-b border-border/80 pb-3">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-mono text-xs uppercase tracking-[0.14em] text-foreground-secondary">
            Topologia de Engenharia
          </span>
        </div>
        <span className="font-mono text-[11px] text-foreground-muted">
          Interativo · Canvas 2D
        </span>
      </div>

      <div
        ref={containerRef}
        onMouseMove={(event) => {
          const rect = event.currentTarget.getBoundingClientRect();
          pointerRef.current = {
            x: (event.clientX - rect.left) / Math.max(rect.width, 1),
            y: (event.clientY - rect.top) / Math.max(rect.height, 1),
            active: true,
          };
        }}
        onMouseLeave={() => {
          pointerRef.current.active = false;
        }}
        className="relative overflow-hidden rounded-xl border border-border/80 bg-canvas/70"
      >
        <canvas
          ref={canvasRef}
          aria-label="Mapa interativo conectando sistemas, operação em campo, automação, IA e Web3"
          className="block h-[270px] w-full"
        />
      </div>

      <div
        role="tablist"
        aria-label="Selecionar nó da topologia"
        className="mt-3 flex flex-wrap gap-1.5"
      >
        {TOPOLOGY_NODES.map((node) => {
          const selected = node.id === selectedId;
          return (
            <button
              key={node.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setSelectedId(node.id)}
              className={cn(
                "cursor-pointer rounded-md border px-2.5 py-1 font-mono text-[11px] transition-colors",
                selected
                  ? "border-accent/50 bg-accent-soft text-accent"
                  : "border-border bg-canvas/50 text-foreground-muted hover:border-border-strong hover:text-foreground",
              )}
            >
              {node.shortLabel}
            </button>
          );
        })}
      </div>

      <div className="mt-3 rounded-xl border border-border/80 bg-surface-elevated/60 p-3.5">
        <div className="flex items-center justify-between gap-2">
          <p className="font-display text-sm font-semibold text-foreground">
            {activeNode.label}
          </p>
          <span className="font-mono text-[11px] text-accent">{activeNode.role}</span>
        </div>
        <p className="mt-1 text-xs leading-relaxed text-foreground-secondary">
          {activeNode.summary}
        </p>
      </div>
    </div>
  );
}
