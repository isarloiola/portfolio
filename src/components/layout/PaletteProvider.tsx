"use client";

import { useEffect, useSyncExternalStore, type ReactNode } from "react";

export type PaletteId = "solar" | "ocean" | "emerald";

export const PALETTE_OPTIONS: Array<{
  id: PaletteId;
  label: string;
  swatchColor: string;
}> = [
  { id: "solar", label: "Solar Hokage", swatchColor: "#f59e0b" },
  { id: "ocean", label: "Ocean Steel", swatchColor: "#38bdf8" },
  { id: "emerald", label: "Emerald Carbon", swatchColor: "#10b981" },
];

const STORAGE_KEY = "isar-palette";
const listeners = new Set<() => void>();
let currentPalette: PaletteId = "solar";

function isValidPalette(value: string | null): value is PaletteId {
  return value === "solar" || value === "ocean" || value === "emerald";
}

function readStoredPalette(): PaletteId {
  if (typeof window === "undefined") {
    return "solar";
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (isValidPalette(stored)) {
      currentPalette = stored;
    }
  } catch {
    // Ignora caso localStorage esteja bloqueado
  }
  return currentPalette;
}

function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function getSnapshot(): PaletteId {
  return readStoredPalette();
}

function getServerSnapshot(): PaletteId {
  return "solar";
}

export function setActivePalette(next: PaletteId): void {
  currentPalette = next;
  if (typeof document !== "undefined") {
    document.documentElement.dataset.palette = next;
  }
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Ignora erro de armazenamento
    }
  }
  for (const listener of listeners) {
    listener();
  }
}

export function usePalette(): {
  palette: PaletteId;
  setPalette: (next: PaletteId) => void;
} {
  const palette = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot,
  );
  return { palette, setPalette: setActivePalette };
}

export function PaletteProvider({ children }: { children: ReactNode }) {
  const { palette } = usePalette();

  useEffect(() => {
    document.documentElement.dataset.palette = palette;
  }, [palette]);

  return <>{children}</>;
}
