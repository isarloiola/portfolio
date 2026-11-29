# Arquitetura e Decisões Técnicas (ADRs)

Este documento registra as decisões arquiteturais tomadas no desenvolvimento do portfólio profissional de **Isar Loiola**.

---

## 1. Visão Geral da Arquitetura

O projeto foi construído com **Next.js (App Router)** em modo de **exportação estática (`output: "export"`)**, combinando separação estrita entre conteúdo e interface, tipagem TypeScript rigorosa (`strict: true` + `noUncheckedIndexedAccess: true`) e componentes reutilizáveis.

```text
src/
├── app/            # Rotas, layout global, metadados SEO, sitemap, robots e páginas de projeto
├── components/
│   ├── layout/     # Header, MobileNav, SectionRail, Footer, ThemeToggle, ReadingProgress
│   ├── sections/   # Seções principais da Home (Hero, Sobre, Projetos, Terminal, Experiência, Lab, Serviços, Contato)
│   ├── interactive/# Canvas de topologia, Terminal interativo, Cards, Timeline, Esquemas SVG, Formulário
│   └── ui/         # Primitivos acessíveis e reutilizáveis (Button, Badge, SectionHeading, Reveal, BrandIcons)
├── data/           # Única fonte da verdade para conteúdo (perfil, projetos, timeline, lab, serviços, contatos)
├── hooks/          # Hooks de estado de hidratação e observação de seções
├── lib/            # Utilitários puros (motor do terminal, schemas Zod, paths, formatação de briefing)
├── styles/         # Sistema de design em Tailwind CSS v4 (temas claro/escuro e tokens semânticos)
└── types/          # Contratos TypeScript de domínio
```

---

## 2. Decisões Arquiteturais Relevantes

### ADR-01 — Exportação Estática (`output: "export"`) para GitHub Pages
- **Contexto**: O projeto deve rodar gratuitamente no GitHub Pages, sem infraestrutura paga ou backend obrigatório na v1.
- **Decisão**: Utilizar `output: "export"`, `trailingSlash: true`, `images: { unoptimized: true }`, `generateStaticParams()` nas rotas dinâmicas (`/projetos/[slug]`) e `export const dynamic = "force-static"` em `sitemap.ts` e `robots.ts`.
- **Consequência**: Custo zero de hospedagem, latência mínima via CDN estática e compatibilidade direta tanto com subcaminho do GitHub Pages (`NEXT_PUBLIC_BASE_PATH`) quanto com o domínio raiz futuro `isarloiola.com.br`.

### ADR-02 — Canvas 2D sob medida em vez de Three.js / React Three Fiber
- **Contexto**: A direção visual pede *70% Tech Minimal + 30% Digital Experience* e estabelece que elementos 3D devem ser usados somente quando agregarem valor real, sem sacrificar performance.
- **Decisão**: Substituir WebGL/Three.js por um **Canvas 2D interativo de Topologia de Engenharia** (`SystemsTopologyCanvas`), acompanhado de seletores acessíveis por teclado.
- **Justificativa**: Evita centenas de kilobytes adicionais no bundle inicial, elimina risco de degradação de LCP/INP em dispositivos móveis, respeita nativamente `prefers-reduced-motion` e reage instantaneamente à alternância entre tema claro e escuro.

### ADR-03 — Separação Estrita entre Conteúdo (`src/data/`) e Apresentação (`src/components/`)
- **Contexto**: Dados pessoais, datas exatas, canais externos e stacks não confirmadas não devem ser inventados e precisam ser fáceis de atualizar no futuro.
- **Decisão**: Isolar 100% dos textos, projetos, timeline, trilhas de laboratório, serviços e canais de contato em arquivos tipados dentro de `src/data/`.
- **Benefício**: Evolução segura de conteúdo e inclusão de novos projetos/capturas sem tocar na lógica de interface.

### ADR-04 — Motor Determinístico do Terminal Desacoplado da UI
- **Contexto**: O terminal interativo deve executar comandos reais sobre o portfólio sem simular acesso ao sistema operacional.
- **Decisão**: Isolar o parser e executor de comandos em `src/lib/terminal-engine.ts` como função pura, retornando linhas tipadas e ações declarativas (`clear`, `theme`, `navigate`).
- **Benefício**: Testabilidade unitária completa em Vitest e comportamento previsível em desktop e mobile.

### ADR-05 — Formulário de Contato Static-First sem Falsas Promessas
- **Contexto**: Hospedagem estática no GitHub Pages não possui servidor Node/SMTP próprio para envio direto de e-mails.
- **Decisão**: Implementar validação rigorosa com **Zod** e suportar três modos reais e transparentes em `ContactForm.tsx`:
  1. **Endpoint configurável (`NEXT_PUBLIC_CONTACT_ENDPOINT`)**: envia via `POST` JSON caso o proprietário conecte um provedor compatível (ex.: Formspree, Web3Forms ou Worker próprio).
  2. **Cliente de e-mail (`mailto:`)**: ativado automaticamente quando o e-mail oficial for preenchido em `src/data/contact.ts`.
  3. **Briefing Validado (padrão atual)**: estrutura a mensagem validada permitindo **Copiar briefing** e **Baixar .txt**, informando com transparência que o envio direto depende de configuração externa.

### ADR-06 — Fixação de Versões Compatíveis de Tooling
- **Decisão**: Manter `typescript@^5.9.3` e `eslint@^9.39.5` em vez de adotar versões major recém-lançadas incompatíveis com os plugins do ecossistema Next.js (`typescript-eslint@8.x` e `eslint-plugin-react@7.37`), evitando falhas de peer dependencies.

---

## 3. Limitações da Hospedagem Estática e Alternativas

| Limitação | Impacto na v1 | Alternativa recomendada para evolução |
| --- | --- | --- |
| Ausência de API Routes no servidor | Formulário não dispara e-mail diretamente via SMTP próprio | Configurar `NEXT_PUBLIC_CONTACT_ENDPOINT` (Cloudflare Worker gratuito ou serviço de formulário) ou preencher o e-mail oficial em `src/data/contact.ts` |
| Otimização automática de imagem do Next (`/_next/image`) indisponível no export estático | `images.unoptimized: true` habilitado | Comprimir imagens antecipadamente em `.webp` / `.avif` antes de colocá-las em `public/projects/` |
| Conteúdo gerenciado via arquivos locais | Alterações exigem commit e novo build | Manter `src/data/` versionado ou migrar futuramente para CMS headless mantendo geração estática |
