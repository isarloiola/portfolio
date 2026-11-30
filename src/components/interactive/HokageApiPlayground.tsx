"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  Check,
  Copy,
  ExternalLink,
  Loader2,
  Play,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { AnimatedTabs, type TabOption } from "@/components/ui/AnimatedTabs";
import { Badge } from "@/components/ui/Badge";
import { LiveDot } from "@/components/ui/LiveDot";
import {
  HOKAGE_PUBLIC_WALLET,
  fetchHokagePassportResult,
  fetchPiPrice,
  validatePiWallet,
} from "@/lib/hokage-api";
import type {
  HokagePiPriceData,
  HokageWalletValidationData,
} from "@/types/portfolio";

type EndpointTab = "passaporte" | "cotacao" | "validador";
type CodeTab = "widget" | "fetch" | "sdk";

const ENDPOINT_TABS: Array<TabOption<EndpointTab>> = [
  { id: "passaporte", label: "Passaporte" },
  { id: "cotacao", label: "Cotação Pi" },
  { id: "validador", label: "Validador Anti-Golpe" },
];

const CODE_TABS: Array<TabOption<CodeTab>> = [
  { id: "widget", label: "Widget (2 linhas)" },
  { id: "fetch", label: "JavaScript (fetch)" },
  { id: "sdk", label: "SDK HokageAPI" },
];

const CODE_SNIPPETS: Record<CodeTab, string> = {
  widget: `<div data-hokage-passport="hokage22b" data-theme="dark"></div>
<script src="https://hokage22b.com/assets/js/hokage-embed.js" async></script>`,
  fetch: `const res = await fetch(
  "https://yhzoehwkuxteihsnagcj.supabase.co/functions/v1/public-api/v1/passaportes?u=hokage22b"
);
const { data } = await res.json();
console.log(data.passport.handle, data.passport.products);`,
  sdk: `<script src="https://hokage22b.com/assets/js/hokage-sdk.js"></script>
<script>
  const { passport } = await HokageAPI.getPassport("hokage22b");
  const cotacao = await HokageAPI.getPiPrice("BRL");
</script>`,
};

const SAMPLE_SECRET_EXAMPLE =
  "SFAKEEXAMPLEKEYDOESNOTEXIST1234567890123456789012345678";

export function HokageApiPlayground() {
  const [endpointTab, setEndpointTab] = useState<EndpointTab>("passaporte");
  const [codeTab, setCodeTab] = useState<CodeTab>("widget");
  const [loading, setLoading] = useState(false);

  const [passportJson, setPassportJson] = useState<string | null>(null);
  const [passportLatency, setPassportLatency] = useState<number | null>(null);

  const [piPrice, setPiPrice] = useState<HokagePiPriceData | null>(null);

  const [walletInput, setWalletInput] = useState(HOKAGE_PUBLIC_WALLET);
  const [walletResult, setWalletResult] =
    useState<HokageWalletValidationData | null>(null);

  const [codeCopied, setCodeCopied] = useState(false);

  const runPassportTest = async () => {
    setLoading(true);
    const res = await fetchHokagePassportResult("hokage22b");
    setLoading(false);
    setPassportLatency(res.latencyMs);
    setPassportJson(
      JSON.stringify(res.rawPreview ?? res.passport, null, 2),
    );
  };

  const runPiPriceTest = async () => {
    setLoading(true);
    const res = await fetchPiPrice("BRL");
    setLoading(false);
    if (res) {
      setPiPrice(res);
    }
  };

  const runWalletValidation = async (addressToTest?: string) => {
    const target = (addressToTest ?? walletInput).trim();
    if (!target) return;
    if (addressToTest) {
      setWalletInput(addressToTest);
    }
    setLoading(true);
    const res = await validatePiWallet(target);
    setLoading(false);
    if (res) {
      setWalletResult(res);
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(CODE_SNIPPETS[codeTab]);
      setCodeCopied(true);
      window.setTimeout(() => setCodeCopied(false), 2000);
    } catch {
      // Ignora silenciosamente se clipboard não estiver disponível
    }
  };

  return (
    <div className="flex h-full flex-col justify-between space-y-5 rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-3 py-1 font-mono text-[11px] text-foreground-secondary">
            <LiveDot color="live" />
            <span>API Aberta · Zero Servidor · CORS *</span>
          </div>
          <a
            href="https://hokage22b.com/construir"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
          >
            <span>hokage22b.com/construir</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>

        <div className="space-y-1">
          <h3 className="font-display text-lg font-semibold text-foreground sm:text-xl">
            Teste a API Pública do Hokage22B ao vivo
          </h3>
          <p className="text-xs leading-relaxed text-foreground-secondary sm:text-sm">
            Outros sites, bots e lojas podem consultar Passaportes, cotação Pi e validação de segurança sem precisar de servidor próprio.
          </p>
        </div>

        <AnimatedTabs
          tabs={ENDPOINT_TABS}
          activeId={endpointTab}
          onChange={setEndpointTab}
          layoutId="hokage-api-tester"
          ariaLabel="Escolher consulta ao vivo da API"
        />

        <AnimatePresence mode="wait" initial={false}>
          {endpointTab === "passaporte" ? (
            <motion.div
              key="passaporte"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="space-y-3 rounded-xl border border-border bg-canvas/75 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <code className="font-mono text-[11px] text-accent">
                  GET /v1/passaportes?u=hokage22b
                </code>
                <button
                  type="button"
                  onClick={runPassportTest}
                  disabled={loading}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Play className="h-3 w-3" aria-hidden="true" />
                  )}
                  <span>Executar consulta ao vivo</span>
                </button>
              </div>

              {passportJson ? (
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <Badge variant="live">200 OK · {passportLatency}ms</Badge>
                    <span className="text-[11px] text-foreground-muted">
                      Resposta real da API
                    </span>
                  </div>
                  <pre className="max-h-40 overflow-auto rounded-lg border border-border bg-surface p-3 font-mono text-[11px] leading-relaxed text-foreground-secondary">
                    {passportJson}
                  </pre>
                </div>
              ) : (
                <p className="text-xs text-foreground-muted">
                  Clique em “Executar consulta ao vivo” para ver o JSON real retornado pela API com perfil, redes e produtos.
                </p>
              )}
            </motion.div>
          ) : null}

          {endpointTab === "cotacao" ? (
            <motion.div
              key="cotacao"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="space-y-3 rounded-xl border border-border bg-canvas/75 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <code className="font-mono text-[11px] text-accent">
                  GET /v1/tools/pi-price?currency=BRL
                </code>
                <button
                  type="button"
                  onClick={runPiPriceTest}
                  disabled={loading}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <Play className="h-3 w-3" aria-hidden="true" />
                  )}
                  <span>Consultar cotação agora</span>
                </button>
              </div>

              {piPrice ? (
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="live">200 OK · {piPrice.latencyMs}ms</Badge>
                    <span className="font-display text-sm font-bold text-foreground">
                      1 π = R$ {piPrice.price.toFixed(4)}
                    </span>
                    <span className="font-mono text-xs text-foreground-muted">
                      (${piPrice.priceUsd.toFixed(4)} USD)
                    </span>
                  </div>
                  <pre className="max-h-36 overflow-auto rounded-lg border border-border bg-surface p-3 font-mono text-[11px] leading-relaxed text-foreground-secondary">
                    {JSON.stringify(piPrice.raw, null, 2)}
                  </pre>
                </div>
              ) : (
                <p className="text-xs text-foreground-muted">
                  Consulta a cotação normalizada da Pi Network em Reais e Dólares com cache em borda de 60s.
                </p>
              )}
            </motion.div>
          ) : null}

          {endpointTab === "validador" ? (
            <motion.div
              key="validador"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="space-y-3 rounded-xl border border-border bg-canvas/75 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <code className="font-mono text-[11px] text-accent">
                  GET /v1/tools/validate-wallet
                </code>
                <div className="flex flex-wrap gap-1.5">
                  <button
                    type="button"
                    onClick={() => runWalletValidation(HOKAGE_PUBLIC_WALLET)}
                    className="cursor-pointer rounded-md border border-border bg-surface px-2 py-1 text-[11px] text-foreground-secondary hover:border-status-live/50 hover:text-status-live"
                  >
                    Testar pública (G...)
                  </button>
                  <button
                    type="button"
                    onClick={() => runWalletValidation(SAMPLE_SECRET_EXAMPLE)}
                    className="cursor-pointer rounded-md border border-border bg-surface px-2 py-1 text-[11px] text-foreground-secondary hover:border-rose-500/50 hover:text-rose-500"
                  >
                    Simular secreta (S...)
                  </button>
                </div>
              </div>

              <div className="flex gap-2">
                <label htmlFor="hokage-wallet-input" className="sr-only">
                  Endereço de carteira Pi para validar
                </label>
                <input
                  id="hokage-wallet-input"
                  type="text"
                  value={walletInput}
                  onChange={(e) => setWalletInput(e.target.value)}
                  className="w-full rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-[11px] text-foreground focus:border-accent focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => runWalletValidation()}
                  disabled={loading}
                  className="shrink-0 cursor-pointer rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground hover:opacity-90 active:scale-[0.98] disabled:opacity-60"
                >
                  Validar
                </button>
              </div>

              {walletResult ? (
                <div
                  className={
                    walletResult.valid
                      ? "flex items-start gap-2 rounded-lg border border-status-live/35 bg-status-live/10 p-3 text-xs text-status-live"
                      : "flex items-start gap-2 rounded-lg border border-rose-500/35 bg-rose-500/10 p-3 text-xs text-rose-500 dark:text-rose-400"
                  }
                >
                  {walletResult.valid ? (
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  ) : (
                    <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                  )}
                  <div className="space-y-1">
                    <p className="font-semibold">{walletResult.message}</p>
                    <p className="font-mono text-[10px] opacity-80">
                      Latência: {walletResult.latencyMs}ms
                    </p>
                  </div>
                </div>
              ) : null}
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="space-y-3 border-t border-border/80 pt-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <AnimatedTabs
            tabs={CODE_TABS}
            activeId={codeTab}
            onChange={setCodeTab}
            layoutId="hokage-code-tabs"
            ariaLabel="Exemplos de código de integração"
          />

          <button
            type="button"
            onClick={handleCopyCode}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-3 py-1.5 font-mono text-[11px] text-foreground-secondary transition-colors hover:border-accent/50 hover:text-foreground"
          >
            <AnimatePresence mode="wait" initial={false}>
              {codeCopied ? (
                <motion.span
                  key="ok"
                  initial={{ scale: 0.75, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.75, opacity: 0 }}
                  className="inline-flex items-center gap-1 text-status-live"
                >
                  <Check className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Código copiado</span>
                </motion.span>
              ) : (
                <motion.span
                  key="copy"
                  initial={{ scale: 0.75, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.75, opacity: 0 }}
                  className="inline-flex items-center gap-1"
                >
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Copiar código</span>
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>

        <pre className="overflow-x-auto rounded-xl border border-border bg-canvas p-3.5 font-mono text-[11px] leading-relaxed text-foreground-secondary">
          <code>{CODE_SNIPPETS[codeTab]}</code>
        </pre>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
          <a
            href="https://hokage22b.com/construir"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
          >
            <span>Documentação completa (/construir)</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
          <a
            href="https://github.com/isarloiola/hokage22b/tree/main/docs/starter-kit"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-foreground-secondary hover:text-foreground"
          >
            <span>Starter Kit no GitHub</span>
            <ExternalLink className="h-3 w-3" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
