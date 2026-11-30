"use client";

import { useTheme } from "next-themes";
import { useEffect, useRef, type PointerEvent } from "react";
import { usePalette } from "@/components/layout/PaletteProvider";
import { useMounted } from "@/hooks/useMounted";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

const PHI = (1 + Math.sqrt(5)) / 2;

const RAW_VERTICES: Vec3[] = [
  { x: -1, y: PHI, z: 0 },
  { x: 1, y: PHI, z: 0 },
  { x: -1, y: -PHI, z: 0 },
  { x: 1, y: -PHI, z: 0 },
  { x: 0, y: -1, z: PHI },
  { x: 0, y: 1, z: PHI },
  { x: 0, y: -1, z: -PHI },
  { x: 0, y: 1, z: -PHI },
  { x: PHI, y: 0, z: -1 },
  { x: PHI, y: 0, z: 1 },
  { x: -PHI, y: 0, z: -1 },
  { x: -PHI, y: 0, z: 1 },
].map((v) => {
  const len = Math.hypot(v.x, v.y, v.z);
  return { x: v.x / len, y: v.y / len, z: v.z / len };
});

const EDGES: Array<[number, number]> = [
  [0, 1], [0, 5], [0, 7], [0, 10], [0, 11],
  [1, 5], [1, 7], [1, 8], [1, 9],
  [2, 3], [2, 4], [2, 6], [2, 10], [2, 11],
  [3, 4], [3, 6], [3, 8], [3, 9],
  [4, 5], [4, 9], [4, 11],
  [5, 9], [5, 11],
  [6, 7], [6, 8], [6, 10],
  [7, 8], [7, 10],
  [8, 9],
  [10, 11],
];

function rotatePoint(p: Vec3, ax: number, ay: number): Vec3 {
  const cosY = Math.cos(ay);
  const sinY = Math.sin(ay);
  const x1 = p.x * cosY - p.z * sinY;
  const z1 = p.x * sinY + p.z * cosY;

  const cosX = Math.cos(ax);
  const sinX = Math.sin(ax);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

export function Interactive3DOrb() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<{
    dragging: boolean;
    lastX: number;
    lastY: number;
    velX: number;
    velY: number;
    angleX: number;
    angleY: number;
  }>({
    dragging: false,
    lastX: 0,
    lastY: 0,
    velX: 0.004,
    velY: 0.008,
    angleX: 0.35,
    angleY: 0.5,
  });

  const mounted = useMounted();
  const { palette } = usePalette();
  const { resolvedTheme } = useTheme();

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
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const styles =
      typeof window !== "undefined" && typeof window.getComputedStyle === "function"
        ? window.getComputedStyle(document.documentElement)
        : null;

    const accent = styles?.getPropertyValue("--accent").trim() || "#f59e0b";
    const secondary =
      styles?.getPropertyValue("--accent-secondary").trim() || "#ea580c";
    const isDark = !mounted || resolvedTheme !== "light";

    let width = container.clientWidth || 320;
    const height = 160;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let isVisible = true;

    const resize = () => {
      width = container.clientWidth || 320;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = "100%";
      canvas.style.height = `${height}px`;
    };

    resize();

    const drawFrame = () => {
      const state = dragRef.current;
      if (!prefersReducedMotion && !state.dragging) {
        state.angleX += state.velX;
        state.angleY += state.velY;
        state.velX = state.velX * 0.96 + 0.0025 * 0.04;
        state.velY = state.velY * 0.96 + 0.0075 * 0.04;
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.34;
      const camera = 3.2;

      const projected = RAW_VERTICES.map((v) => {
        const r = rotatePoint(v, state.angleX, state.angleY);
        const scale = camera / (camera - r.z);
        return {
          x: cx + r.x * radius * scale,
          y: cy + r.y * radius * scale,
          z: r.z,
          scale,
        };
      });

      // Anel orbital inclinado externo
      ctx.beginPath();
      for (let step = 0; step <= 48; step++) {
        const theta = (step / 48) * Math.PI * 2;
        const ringPt = rotatePoint(
          { x: Math.cos(theta) * 1.24, y: Math.sin(theta) * 0.28, z: Math.sin(theta) * 1.15 },
          state.angleX * 0.7,
          state.angleY * 0.9,
        );
        const s = camera / (camera - ringPt.z);
        const rx = cx + ringPt.x * radius * s;
        const ry = cy + ringPt.y * radius * s;
        if (step === 0) ctx.moveTo(rx, ry);
        else ctx.lineTo(rx, ry);
      }
      ctx.strokeStyle = secondary;
      ctx.globalAlpha = isDark ? 0.35 : 0.28;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      // Arestas do poliedro 3D com profundidade
      for (const [i, j] of EDGES) {
        const a = projected[i];
        const b = projected[j];
        if (!a || !b) continue;
        const avgZ = (a.z + b.z) * 0.5;
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = avgZ > 0 ? accent : secondary;
        ctx.globalAlpha = Math.max(0.16, Math.min(0.88, (avgZ + 1.2) * 0.42));
        ctx.lineWidth = avgZ > 0.15 ? 1.5 : 1;
        ctx.stroke();
      }

      // Vértices luminosos
      for (const pt of projected) {
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, Math.max(1.8, pt.scale * 2.2), 0, Math.PI * 2);
        ctx.fillStyle = pt.z > 0 ? accent : secondary;
        ctx.globalAlpha = Math.max(0.28, Math.min(0.95, (pt.z + 1.2) * 0.45));
        ctx.fill();
      }

      ctx.globalAlpha = 1;

      if (!prefersReducedMotion && isVisible) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        window.cancelAnimationFrame(rafId);
        if (isVisible) {
          rafId = window.requestAnimationFrame(drawFrame);
        }
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(container);

    drawFrame();

    return () => {
      window.cancelAnimationFrame(rafId);
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, [mounted, palette, resolvedTheme]);

  const handlePointerDown = (event: PointerEvent<HTMLCanvasElement>) => {
    dragRef.current.dragging = true;
    dragRef.current.lastX = event.clientX;
    dragRef.current.lastY = event.clientY;
    try {
      event.currentTarget.setPointerCapture(event.pointerId);
    } catch {
      // Ignora em ambientes sem pointer capture (jsdom)
    }
  };

  const handlePointerMove = (event: PointerEvent<HTMLCanvasElement>) => {
    if (!dragRef.current.dragging) return;
    const dx = event.clientX - dragRef.current.lastX;
    const dy = event.clientY - dragRef.current.lastY;
    dragRef.current.lastX = event.clientX;
    dragRef.current.lastY = event.clientY;
    dragRef.current.velY = dx * 0.008;
    dragRef.current.velX = dy * 0.008;
    dragRef.current.angleY += dx * 0.012;
    dragRef.current.angleX += dy * 0.012;
  };

  const handlePointerUp = () => {
    dragRef.current.dragging = false;
  };

  return (
    <div
      ref={containerRef}
      className="relative min-w-0 max-w-full overflow-hidden rounded-xl border border-border/80 bg-canvas/75"
    >
      <canvas
        ref={canvasRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        aria-label="Escultura geométrica 3D interativa: arraste com o mouse ou dedo para girar"
        className="block h-[160px] w-full touch-none cursor-grab active:cursor-grabbing"
      />
      <span className="pointer-events-none absolute right-2.5 bottom-2 rounded-md border border-border/70 bg-surface/85 px-2 py-0.5 font-mono text-[10px] text-foreground-muted backdrop-blur-xs">
        3D · Arraste para girar
      </span>
    </div>
  );
}
