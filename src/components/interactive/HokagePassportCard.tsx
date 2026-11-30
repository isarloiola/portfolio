"use client";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  Loader2,
  Search,
  ShieldCheck,
  Wallet,
} from "lucide-react";
import { useEffect, useState, type FormEvent, type MouseEvent } from "react";
import { AnimatedTabs, type TabOption } from "@/components/ui/AnimatedTabs";
import { LiveDot } from "@/components/ui/LiveDot";
import { profileData } from "@/data/profile";
import { cn } from "@/lib/cn";
import {
  FALLBACK_HOKAGE_PASSPORT,
  fetchHokagePassportResult,
  formatShortWallet,
} from "@/lib/hokage-api";
import { withBasePath } from "@/lib/paths";
import type { HokageJourneyTier, HokagePassportData } from "@/types/portfolio";

type WidgetMode = "full" | "compact";

const WIDGET_MODES: Array<TabOption<WidgetMode>> = [
  { id: "full", label: "Passaporte Completo" },
  { id: "compact", label: "Widget v2 (Compacto)" },
];

function HokageEmblem({ className }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 512 512"
      aria-hidden="true"
      className={className}
    >
      <polygon
        points="118,166 190,122 190,390 118,346"
        fill="none"
        stroke="#f97316"
        strokeWidth="16"
        strokeLinejoin="miter"
      />
      <polygon
        points="394,166 322,122 322,390 394,346"
        fill="none"
        stroke="#f97316"
        strokeWidth="16"
        strokeLinejoin="miter"
      />
      <polygon
        points="196,256 256,212 316,256 256,300"
        fill="none"
        stroke="#f97316"
        strokeWidth="16"
        strokeLinejoin="miter"
      />
      <polyline
        points="118,278 256,180 394,278"
        fill="none"
        stroke="#f97316"
        strokeWidth="16"
        strokeLinejoin="miter"
      />
      <polyline
        points="118,234 256,332 394,234"
        fill="none"
        stroke="#f97316"
        strokeWidth="16"
        strokeLinejoin="miter"
      />
      <polyline
        points="234,196 256,212 278,196"
        fill="none"
        stroke="#f97316"
        strokeWidth="16"
        strokeLinejoin="miter"
      />
      <polyline
        points="234,316 256,300 278,316"
        fill="none"
        stroke="#f97316"
        strokeWidth="16"
        strokeLinejoin="miter"
      />
      <polygon points="256,239 273,256 256,273 239,256" fill="#fbbf24" />
    </svg>
  );
}

function tierBadgeStyle(tier: HokageJourneyTier): string {
  if (tier === "hokage") {
    return "border-amber-500/45 bg-amber-500/15 text-amber-600 dark:text-amber-300";
  }
  if (tier === "construtor") {
    return "border-sky-500/45 bg-sky-500/15 text-sky-700 dark:text-sky-300";
  }
  return "border-emerald-500/45 bg-emerald-500/15 text-emerald-700 dark:text-emerald-300";
}

interface HokagePassportCardProps {
  externalPassport?: HokagePassportData | null;
}

export function HokagePassportCard({
  externalPassport,
}: HokagePassportCardProps) {
  const [passport, setPassport] = useState<HokagePassportData>(
    FALLBACK_HOKAGE_PASSPORT,
  );
  const [mode, setMode] = useState<WidgetMode>("full");
  const [searchInput, setSearchInput] = useState("hokage22b");
  const [loading, setLoading] = useState(false);
  const [lookupError, setLookupError] = useState<string | null>(null);
  const [walletCopied, setWalletCopied] = useState(false);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const prefersReducedMotion = useReducedMotion();
  const isTouchOnly =
    typeof window !== "undefined" &&
    typeof window.matchMedia === "function" &&
    window.matchMedia("(pointer: coarse)").matches;
  const tiltDisabled = Boolean(prefersReducedMotion) || isTouchOnly;

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);
  const smoothX = useSpring(mouseX, { stiffness: 220, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 220, damping: 24 });
  const rotateX = useTransform(smoothY, [0, 1], [3.5, -3.5]);
  const rotateY = useTransform(smoothX, [0, 1], [-3.5, 3.5]);
  const glareX = useTransform(smoothX, [0, 1], [0, 100]);
  const glareY = useTransform(smoothY, [0, 1], [0, 100]);
  const glareBg = useMotionTemplate`radial-gradient(360px circle at ${glareX}% ${glareY}%, rgba(249, 115, 22, 0.14), transparent 65%)`;

  useEffect(() => {
    const controller = new AbortController();
    fetchHokagePassportResult("hokage22b", controller.signal).then((res) => {
      if (!controller.signal.aborted && res.passport) {
        setPassport(res.passport);
      }
    });
    return () => controller.abort();
  }, []);

  const activePassport = externalPassport ?? passport;

  const handleSearch = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const target = searchInput.trim().replace(/^@+/, "") || "hokage22b";
    setLoading(true);
    setLookupError(null);

    const res = await fetchHokagePassportResult(target);
    setLoading(false);

    if (res.passport) {
      setPassport(res.passport);
      setLookupError(null);
      return;
    }

    setLookupError(res.error ?? "Passaporte não encontrado.");
  };

  const handleResetFounder = async () => {
    setSearchInput("hokage22b");
    setLookupError(null);
    setLoading(true);
    const res = await fetchHokagePassportResult("hokage22b");
    setLoading(false);
    if (res.passport) {
      setPassport(res.passport);
    } else {
      setPassport(FALLBACK_HOKAGE_PASSPORT);
    }
  };

  const handleCopyWallet = async () => {
    if (!activePassport.walletAddress) return;
    try {
      await navigator.clipboard.writeText(activePassport.walletAddress);
      setWalletCopied(true);
      window.setTimeout(() => setWalletCopied(false), 2200);
    } catch {
      // Ignora silenciosamente se clipboard estiver indisponível
    }
  };

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (tiltDisabled) return;
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / Math.max(rect.width, 1));
    mouseY.set((event.clientY - rect.top) / Math.max(rect.height, 1));
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const avatarSrc =
    activePassport.username.toLowerCase() === "hokage22b"
      ? withBasePath(profileData.avatarSrc)
      : activePassport.avatarUrl;

  const socialItems = [
    { label: "Instagram", href: activePassport.socials.instagramUrl },
    { label: "YouTube", href: activePassport.socials.youtubeUrl },
    { label: "X / Twitter", href: activePassport.socials.twitterUrl },
    { label: "GitHub", href: activePassport.socials.githubUrl },
    { label: "LinkedIn", href: activePassport.socials.linkedinUrl },
    { label: "Telegram", href: activePassport.socials.telegramUrl },
    { label: "TikTok", href: activePassport.socials.tiktokUrl },
    { label: "Site", href: activePassport.socials.websiteUrl },
  ].filter((item): item is { label: string; href: string } => Boolean(item.href));

  const kbLabel = activePassport.payloadBytes
    ? `${(activePassport.payloadBytes / 1024).toFixed(1)} KB`
    : null;

  return (
    <div className="min-w-0 max-w-full space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <AnimatedTabs
          tabs={WIDGET_MODES}
          activeId={mode}
          onChange={setMode}
          layoutId="hokage-widget-mode"
          ariaLabel="Alternar visualização do Passaporte"
        />
        {activePassport.isLiveFromApi && activePassport.latencyMs ? (
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-foreground-muted">
            <LiveDot color="live" />
            <span>
              Ao vivo · {activePassport.latencyMs}ms
              {kbLabel ? ` · ${kbLabel}` : ""}
            </span>
          </span>
        ) : null}
      </div>

      <form
        onSubmit={handleSearch}
        className="flex flex-wrap items-center gap-2 rounded-xl border border-border bg-surface p-2"
      >
        <label htmlFor="hokage-id-search" className="sr-only">
          Buscar Passaporte por usuário Hokage ID
        </label>
        <div className="relative flex min-w-0 flex-1 items-center">
          <Search
            className="pointer-events-none absolute left-2.5 h-3.5 w-3.5 text-foreground-muted"
            aria-hidden="true"
          />
          <input
            id="hokage-id-search"
            type="text"
            value={searchInput}
            onChange={(e) => setSearchInput(e.target.value)}
            placeholder="Buscar @usuario (ex: hokage22b)"
            className="w-full rounded-lg bg-canvas py-1.5 pr-3 pl-8 font-mono text-xs text-foreground placeholder:text-foreground-muted focus:outline-none focus:ring-1 focus:ring-amber-500/60"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-lg bg-amber-500 px-3 text-xs font-semibold text-zinc-950 transition-all hover:bg-amber-400 active:scale-[0.98] disabled:opacity-60"
        >
          {loading ? (
            <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
          ) : null}
          <span>Puxar Passaporte</span>
        </button>
      </form>

      {lookupError ? (
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-2.5 text-xs text-amber-700 dark:text-amber-300">
          <span>{lookupError}</span>
          <button
            type="button"
            onClick={handleResetFounder}
            className="cursor-pointer font-semibold underline hover:no-underline"
          >
            Voltar para @hokage22b
          </button>
        </div>
      ) : null}

      <div style={{ perspective: 1100 }} className="min-w-0 max-w-full">
        <motion.div
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={
            tiltDisabled
              ? undefined
              : {
                  rotateX,
                  rotateY,
                  transformStyle: "preserve-3d",
                }
          }
          className="relative overflow-hidden rounded-2xl border border-amber-500/40 bg-surface p-5 shadow-lg sm:p-6"
        >
          {!tiltDisabled ? (
            <motion.div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-0"
              style={{ background: glareBg }}
            />
          ) : null}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-6 -bottom-8 z-0 h-40 w-40 opacity-[0.075]"
          >
            <HokageEmblem className="h-full w-full" />
          </div>

          <div className="relative z-10 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border/80 pb-3.5">
              <div className="flex items-center gap-2">
                <HokageEmblem className="h-5 w-5 shrink-0" />
                <span className="font-mono text-[11px] font-bold tracking-[0.08em] text-amber-600 uppercase dark:text-amber-400">
                  HOKAGE22B · PASSAPORTE
                </span>
              </div>

              <span
                className={cn(
                  "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                  tierBadgeStyle(activePassport.journeyTier),
                )}
              >
                {activePassport.levelName}
              </span>
            </div>

            {mode === "compact" ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-amber-500/45 bg-surface-elevated">
                    {avatarSrc && !brokenImages[`avatar-${activePassport.username}`] ? (
                      /* eslint-disable-next-line @next/next/no-img-element -- Suporte a avatar cacheável da API v2 ou asset local */
                      <img
                        src={avatarSrc}
                        alt={`Avatar de ${activePassport.handle}`}
                        width={96}
                        height={96}
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [`avatar-${activePassport.username}`]: true,
                          }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-display text-sm font-bold text-amber-500">
                        {activePassport.username.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-bold text-foreground">
                      {activePassport.handle}
                    </h3>
                    <p className="line-clamp-2 text-xs text-foreground-secondary">
                      {activePassport.bio.slice(0, 110)}
                    </p>
                  </div>
                </div>
                <p className="rounded-lg border border-border/80 bg-canvas/60 px-3 py-2 font-mono text-[11px] text-foreground-muted">
                  Prévia do modo compacto incorporável em qualquer site com 2 linhas de HTML.
                </p>
              </div>
            ) : (
              <>
                <div className="flex items-start gap-4">
                  <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-amber-500/45 bg-surface-elevated">
                    {avatarSrc && !brokenImages[`avatar-${activePassport.username}`] ? (
                      /* eslint-disable-next-line @next/next/no-img-element -- Suporte dinâmico a avatar da API v2 ou asset estático */
                      <img
                        src={avatarSrc}
                        alt={`Avatar de ${activePassport.handle}`}
                        width={128}
                        height={128}
                        onError={() =>
                          setBrokenImages((prev) => ({
                            ...prev,
                            [`avatar-${activePassport.username}`]: true,
                          }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center font-display text-lg font-bold text-amber-500">
                        {activePassport.username.slice(0, 2).toUpperCase()}
                      </div>
                    )}
                  </div>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl font-bold text-foreground">
                        {activePassport.handle}
                      </h3>
                      {activePassport.isPiVerified ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-700 dark:text-emerald-300">
                          <ShieldCheck className="h-3 w-3" aria-hidden="true" />
                          <span>Verificado</span>
                        </span>
                      ) : null}
                    </div>
                    <p className="text-xs leading-relaxed text-foreground-secondary sm:text-sm">
                      {activePassport.bio}
                    </p>
                  </div>
                </div>

                {socialItems.length > 0 ? (
                  <div className="flex flex-wrap gap-2">
                    {socialItems.map((social) => (
                      <a
                        key={social.label}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/soc inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface-elevated/70 px-3 py-1.5 text-xs font-medium text-foreground-secondary transition-colors hover:border-amber-500/50 hover:text-amber-600 dark:hover:text-amber-300"
                      >
                        <span>{social.label}</span>
                        <ExternalLink
                          className="h-3 w-3 transition-transform duration-150 group-hover/soc:translate-x-0.5 group-hover/soc:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </a>
                    ))}
                  </div>
                ) : null}

                <div className="space-y-2.5 border-t border-border/80 pt-4">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Produtos &amp; Materiais no Passaporte</span>
                    </span>
                    <span className="font-mono text-[11px] text-foreground-muted">
                      {activePassport.products.length} itens
                    </span>
                  </div>

                  {activePassport.products.length > 0 ? (
                    <div className="space-y-2.5">
                      {activePassport.products.map((product) => {
                        const imgBroken = Boolean(
                          product.imageUrl && brokenImages[product.imageUrl],
                        );
                        return (
                          <a
                            key={product.title}
                            href={product.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group/prod flex items-center gap-3 rounded-xl border border-border bg-canvas/75 p-2.5 transition-all duration-150 hover:border-amber-500/50 hover:bg-surface-elevated/70"
                          >
                            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-lg border border-border bg-surface-elevated">
                              {product.imageUrl && !imgBroken ? (
                                /* eslint-disable-next-line @next/next/no-img-element -- Capas absolutas vindas da API v2 do Hokage22B */
                                <img
                                  src={product.imageUrl}
                                  alt={`Capa: ${product.title}`}
                                  width={112}
                                  height={112}
                                  loading="lazy"
                                  onError={() =>
                                    setBrokenImages((prev) => ({
                                      ...prev,
                                      [product.imageUrl!]: true,
                                    }))
                                  }
                                  className="h-full w-full object-cover transition-transform duration-200 group-hover/prod:scale-105"
                                />
                              ) : (
                                <div className="flex h-full w-full items-center justify-center text-amber-500">
                                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                                </div>
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <div className="flex flex-wrap items-center gap-1.5">
                                {product.badge ? (
                                  <span className="rounded bg-amber-500/15 px-1.5 py-0.5 font-mono text-[10px] font-medium text-amber-700 dark:text-amber-300">
                                    {product.badge}
                                  </span>
                                ) : null}
                                {product.priceFiat ? (
                                  <span className="font-mono text-[11px] font-semibold text-status-live">
                                    {product.priceFiat}
                                  </span>
                                ) : null}
                                {product.pricePi ? (
                                  <span className="font-mono text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                                    {product.pricePi}
                                  </span>
                                ) : null}
                              </div>

                              <p className="mt-1 truncate text-xs font-semibold text-foreground group-hover/prod:text-amber-600 dark:group-hover/prod:text-amber-300 sm:text-sm">
                                {product.title}
                              </p>
                              <p className="mt-0.5 inline-flex items-center gap-1 text-[11px] font-medium text-accent">
                                <span>{product.cta}</span>
                                <ArrowUpRight
                                  className="h-3 w-3 transition-transform duration-150 group-hover/prod:translate-x-0.5 group-hover/prod:-translate-y-0.5"
                                  aria-hidden="true"
                                />
                              </p>
                            </div>
                          </a>
                        );
                      })}
                    </div>
                  ) : (
                    <p className="rounded-xl border border-border/80 bg-canvas/50 p-3 text-xs text-foreground-muted">
                      Este Passaporte ainda não possui produtos públicos listados.
                    </p>
                  )}
                </div>
              </>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-border/80 pt-4">
              {activePassport.walletAddress ? (
                <button
                  type="button"
                  onClick={handleCopyWallet}
                  title="Copiar chave pública Pi"
                  className="inline-flex min-w-0 max-w-full cursor-pointer items-center gap-2 rounded-lg border border-border bg-canvas px-3 py-1.5 font-mono text-[11px] text-foreground-secondary transition-colors hover:border-amber-500/50 hover:text-foreground"
                >
                  <Wallet className="h-3.5 w-3.5 text-amber-500" aria-hidden="true" />
                  <span>Pi: {formatShortWallet(activePassport.walletAddress)}</span>
                  <AnimatePresence mode="wait" initial={false}>
                    {walletCopied ? (
                      <motion.span
                        key="copied"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                        className="inline-flex items-center gap-1 text-status-live"
                      >
                        <Check className="h-3 w-3" aria-hidden="true" />
                        <span>Copiada</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ scale: 0.7, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.7, opacity: 0 }}
                      >
                        <Copy className="h-3 w-3 text-foreground-muted" aria-hidden="true" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              ) : (
                <span className="font-mono text-[11px] text-foreground-muted">
                  Conta verificada
                </span>
              )}

              <a
                href={activePassport.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/cta inline-flex items-center gap-1.5 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 px-3.5 py-2 text-xs font-bold text-zinc-950 shadow-xs transition-all hover:opacity-95 active:scale-[0.98]"
              >
                <span>Abrir Passaporte Oficial</span>
                <ArrowUpRight
                  className="h-3.5 w-3.5 transition-transform duration-150 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
