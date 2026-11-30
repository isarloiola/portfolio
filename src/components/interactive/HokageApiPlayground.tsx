"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRightLeft,
  Check,
  Copy,
  ExternalLink,
  FileCode2,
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
  HOKAGE_OPENAPI_URL,
  HOKAGE_PUBLIC_WALLET,
  convertPiCurrency,
  fetchHokagePassportResult,
  getHokageBadgeUrl,
  validatePiWallet,
} from "@/lib/hokage-api";
import type {
  HokageConversionData,
  HokageCurrencyCode,
  HokageWalletValidationData,
} from "@/types/portfolio";

type EndpointTab = "passaporte" | "conversor" | "validador" | "badge" | "openapi";
type CodeTab = "widget" | "esm" | "ts" | "post";

const ENDPOINT_TABS: Array<TabOption<EndpointTab>> = [
  { id: "passaporte", label: "Passaporte 1,8 KB" },
  { id: "conversor", label: "Conversor π ↔ R$" },
  { id: "validador", label: "Validador POST" },
  { id: "badge", label: "Badge SVG" },
  { id: "openapi", label: "OpenAPI 3.1" },
];

const CODE_TABS: Array<TabOption<CodeTab>> = [
  { id: "widget", label: "Widget v2 (2 linhas)" },
  { id: "esm", label: "SDK ESM" },
  { id: "ts", label: "TypeScript" },
  { id: "post", label: "POST Validador" },
];

const CODE_SNIPPETS: Record<CodeTab, string> = {
  widget: `<div
  data-hokage-passport="hokage22b"
  data-layout="full"
  data-theme="auto"
  data-hide="whatsapp"
></div>
<script src="https://hokage22b.com/assets/js/hokage-embed.js" async></script>`,
  esm: `import { createClient } from "https://hokage22b.com/assets/js/hokage-sdk.mjs";

const hokage = createClient({ appName: "meu-app" });
const { passport } = await hokage.getPassport("hokage22b", {
  includeAvatar: false,
  excludeSocials: ["whatsapp"],
  excludeCommunityLinks: true,
});`,
  ts: `/// <reference path="./hokage-sdk.d.ts" />
import type { HokagePassportDetail } from "hokage-sdk";

// Contratos tipados disponíveis em:
// https://hokage22b.com/assets/js/hokage-sdk.d.ts`,
  post: `const res = await fetch(
  "https://yhzoehwkuxteihsnagcj.supabase.co/functions/v1/public-api/v1/tools/validate-wallet",
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ address: carteira }),
  }
);
const { data } = await res.json(); // { valid, is_secret_key, error_code }`,
};

const SAMPLE_SECRET_EXAMPLE =
  "SFAKEEXAMPLEKEYDOESNOTEXIST1234567890123456789012345678";

export function HokageApiPlayground() {
  const [endpointTab, setEndpointTab] = useState<EndpointTab>("passaporte");
  const [codeTab, setCodeTab] = useState<CodeTab>("widget");
  const [loading, setLoading] = useState(false);

  const [passportJson, setPassportJson] = useState<string | null>(null);
  const [passportMeta, setPassportMeta] = useState<{
    latencyMs: number;
    bytes?: number;
    etag?: string | null;
  } | null>(null);

  const [convertAmount, setConvertAmount] = useState("7.5");
  const [convertPair, setConvertPair] = useState<
    `${HokageCurrencyCode}->${HokageCurrencyCode}`
  >("PI->BRL");
  const [conversion, setConversion] = useState<HokageConversionData | null>(null);

  const [walletInput, setWalletInput] = useState(HOKAGE_PUBLIC_WALLET);
  const [walletResult, setWalletResult] =
    useState<HokageWalletValidationData | null>(null);

  const [badgeTheme, setBadgeTheme] = useState<"dark" | "light">("dark");
  const [badgeCopied, setBadgeCopied] = useState(false);

  const [codeCopied, setCodeCopied] = useState(false);

  const runPassportTest = async () => {
    setLoading(true);
    const res = await fetchHokagePassportResult("hokage22b");
    setLoading(false);
    setPassportMeta({
      latencyMs: res.latencyMs,
      bytes: res.payloadBytes,
      etag: res.etag,
    });
    setPassportJson(JSON.stringify(res.rawPreview ?? res.passport, null, 2));
  };

  const runConversionTest = async () => {
    const amount = Number(convertAmount.replace(",", "."));
    if (!Number.isFinite(amount) || amount <= 0) return;
    const [from, to] = convertPair.split("->") as [
      HokageCurrencyCode,
      HokageCurrencyCode,
    ];
    setLoading(true);
    const res = await convertPiCurrency(amount, from, to);
    setLoading(false);
    if (res) {
      setConversion(res);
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

  const handleCopyBadgeMarkdown = async () => {
    const url = getHokageBadgeUrl("hokage22b", badgeTheme);
    const md = `[![Hokage22B](${url})](https://hokage22b.com/pioneiro?u=hokage22b)`;
    try {
      await navigator.clipboard.writeText(md);
      setBadgeCopied(true);
      window.setTimeout(() => setBadgeCopied(false), 2000);
    } catch {
      // Ignora silenciosamente
    }
  };

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(CODE_SNIPPETS[codeTab]);
      setCodeCopied(true);
      window.setTimeout(() => setCodeCopied(false), 2000);
    } catch {
      // Ignora silenciosamente
    }
  };

  return (
    <div className="flex h-full min-w-0 max-w-full flex-col justify-between space-y-5 overflow-hidden rounded-2xl border border-border bg-surface p-5 sm:p-6">
      <div className="min-w-0 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-surface-elevated px-3 py-1 font-mono text-[11px] text-foreground-secondary">
            <LiveDot color="live" />
            <span>API v2 Aberta · ETag · Zero Servidor</span>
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
            Experimente as rotas reais: Passaporte enxuto (1,8 KB), conversor π ↔ moeda local, validador seguro via POST, Badge SVG e contrato OpenAPI 3.1.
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
              className="min-w-0 space-y-3 rounded-xl border border-border bg-canvas/75 p-4"
            >
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                <code className="break-all font-mono text-[11px] text-accent">
                  GET /v1/passaportes?u=hokage22b&amp;include_avatar=false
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

              {passportJson && passportMeta ? (
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="live">
                      200 OK · {passportMeta.latencyMs}ms
                    </Badge>
                    {passportMeta.bytes ? (
                      <Badge variant="accent">
                        {(passportMeta.bytes / 1024).toFixed(2)} KB enxuto
                      </Badge>
                    ) : null}
                    {passportMeta.etag ? (
                      <span className="font-mono text-[10px] text-foreground-muted">
                        ETag: {passportMeta.etag}
                      </span>
                    ) : null}
                  </div>
                  <pre className="max-h-40 w-full max-w-full overflow-auto rounded-lg border border-border bg-surface p-3 font-mono text-[11px] leading-relaxed text-foreground-secondary">
                    {passportJson}
                  </pre>
                </div>
              ) : (
                <p className="text-xs text-foreground-muted">
                  Retorna JSON enxuto (~1,8 KB em vez de 19 KB) com avatar em rota cacheável separada, URLs absolutas e ETag.
                </p>
              )}
            </motion.div>
          ) : null}

          {endpointTab === "conversor" ? (
            <motion.div
              key="conversor"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="space-y-3 rounded-xl border border-border bg-canvas/75 p-4"
            >
              <code className="block break-all font-mono text-[11px] text-accent">
                GET /v1/tools/convert?amount={convertAmount}&amp;from=
                {convertPair.split("->")[0]}&amp;to={convertPair.split("->")[1]}
              </code>

              <div className="flex flex-wrap items-center gap-2">
                <label htmlFor="hokage-convert-amount" className="sr-only">
                  Valor para converter
                </label>
                <input
                  id="hokage-convert-amount"
                  type="number"
                  min="0.01"
                  step="any"
                  value={convertAmount}
                  onChange={(e) => setConvertAmount(e.target.value)}
                  className="w-24 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground focus:border-accent focus:outline-none"
                />

                <label htmlFor="hokage-convert-pair" className="sr-only">
                  Par de moedas
                </label>
                <select
                  id="hokage-convert-pair"
                  value={convertPair}
                  onChange={(e) =>
                    setConvertPair(
                      e.target.value as `${HokageCurrencyCode}->${HokageCurrencyCode}`,
                    )
                  }
                  className="rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground focus:border-accent focus:outline-none"
                >
                  <option value="PI->BRL">PI → BRL (R$)</option>
                  <option value="BRL->PI">BRL (R$) → PI</option>
                  <option value="PI->USD">PI → USD ($)</option>
                  <option value="PI->EUR">PI → EUR (€)</option>
                </select>

                <button
                  type="button"
                  onClick={runConversionTest}
                  disabled={loading}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground transition-all hover:opacity-90 active:scale-[0.98] disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
                  ) : (
                    <ArrowRightLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>Converter ao vivo</span>
                </button>
              </div>

              {conversion ? (
                <div className="space-y-2 rounded-lg border border-border bg-surface p-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-display text-base font-bold text-foreground">
                      {conversion.amount} {conversion.from} ={" "}
                      <span className="text-accent">
                        {conversion.convertedAmount} {conversion.to}
                      </span>
                    </span>
                    <Badge variant="live">
                      {conversion.latencyMs}ms · {conversion.source}
                    </Badge>
                  </div>
                  <p className="font-mono text-[11px] text-foreground-muted">
                    1 π = R$ {conversion.piPriceBrl.toFixed(4)} · $
                    {conversion.piPriceUsd.toFixed(4)} USD
                  </p>
                </div>
              ) : (
                <p className="text-xs text-foreground-muted">
                  Converte valores entre Pi e moedas locais em tempo real com cache compartilhado e fallback automático.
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
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                <code className="break-all font-mono text-[11px] text-accent">
                  POST /v1/tools/validate-wallet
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
                  className="min-w-0 flex-1 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-[11px] text-foreground focus:border-accent focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => runWalletValidation()}
                  disabled={loading}
                  className="shrink-0 cursor-pointer rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground hover:opacity-90 active:scale-[0.98] disabled:opacity-60"
                >
                  Validar POST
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
                    <p className="font-mono text-[10px] opacity-85">
                      {walletResult.errorCode ? `code: ${walletResult.errorCode} · ` : ""}
                      {walletResult.latencyMs}ms · enviado via POST (sem vazar na URL)
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-xs text-foreground-muted">
                  A validação via POST evita que chaves secretas (S...) fiquem gravadas em históricos ou logs de URL.
                </p>
              )}
            </motion.div>
          ) : null}

          {endpointTab === "badge" ? (
            <motion.div
              key="badge"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="space-y-3 rounded-xl border border-border bg-canvas/75 p-4"
            >
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                <code className="break-all font-mono text-[11px] text-accent">
                  GET /v1/badge?u=hokage22b&amp;theme={badgeTheme}
                </code>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    onClick={() => setBadgeTheme("dark")}
                    className={
                      badgeTheme === "dark"
                        ? "cursor-pointer rounded-md bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground"
                        : "cursor-pointer rounded-md border border-border bg-surface px-2.5 py-1 text-[11px] text-foreground-secondary"
                    }
                  >
                    Escuro
                  </button>
                  <button
                    type="button"
                    onClick={() => setBadgeTheme("light")}
                    className={
                      badgeTheme === "light"
                        ? "cursor-pointer rounded-md bg-accent px-2.5 py-1 text-[11px] font-semibold text-accent-foreground"
                        : "cursor-pointer rounded-md border border-border bg-surface px-2.5 py-1 text-[11px] text-foreground-secondary"
                    }
                  >
                    Claro
                  </button>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-border bg-surface p-3.5">
                {/* eslint-disable-next-line @next/next/no-img-element -- Badge SVG dinâmico servido pela API pública */}
                <img
                  src={getHokageBadgeUrl("hokage22b", badgeTheme)}
                  alt="Badge oficial Hokage22B gerado pela API"
                  width={220}
                  height={28}
                  className="h-7 w-auto"
                />

                <button
                  type="button"
                  onClick={handleCopyBadgeMarkdown}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-border bg-surface-elevated px-3 py-1.5 font-mono text-[11px] text-foreground-secondary hover:border-accent/50 hover:text-foreground"
                >
                  {badgeCopied ? (
                    <Check className="h-3.5 w-3.5 text-status-live" aria-hidden="true" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  <span>{badgeCopied ? "Markdown copiado" : "Copiar Markdown"}</span>
                </button>
              </div>
            </motion.div>
          ) : null}

          {endpointTab === "openapi" ? (
            <motion.div
              key="openapi"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.16 }}
              className="space-y-3 rounded-xl border border-border bg-canvas/75 p-4"
            >
              <div className="flex min-w-0 flex-wrap items-center justify-between gap-2">
                <code className="break-all font-mono text-[11px] text-accent">
                  GET /v1/openapi.json
                </code>
                <Badge variant="accent">OpenAPI 3.1 · 13 rotas</Badge>
              </div>
              <p className="text-xs leading-relaxed text-foreground-secondary">
                Especificação completa da API em JSON padrão OpenAPI 3.1 para importar no Postman, Insomnia, Swagger ou gerar clientes automáticos.
              </p>
              <div className="flex flex-wrap gap-2">
                <a
                  href={HOKAGE_OPENAPI_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3 py-1.5 text-xs font-semibold text-accent-foreground hover:opacity-90"
                >
                  <FileCode2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Abrir openapi.json</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
                <a
                  href="https://hokage22b.com/assets/js/hokage-sdk.d.ts"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-surface px-3 py-1.5 font-mono text-xs text-foreground-secondary hover:border-border-strong hover:text-foreground"
                >
                  <span>hokage-sdk.d.ts</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </div>

      <div className="min-w-0 space-y-3 border-t border-border/80 pt-4">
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

        <pre className="w-full max-w-full overflow-x-auto rounded-xl border border-border bg-canvas p-3.5 font-mono text-[11px] leading-relaxed text-foreground-secondary">
          <code>{CODE_SNIPPETS[codeTab]}</code>
        </pre>

        <div className="flex flex-wrap items-center justify-between gap-2 pt-1 text-xs">
          <a
            href="https://hokage22b.com/construir"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 font-medium text-accent hover:underline"
          >
            <span>Documentação e gerador visual (/construir)</span>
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
