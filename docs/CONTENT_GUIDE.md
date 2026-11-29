# Guia de Atualização de Conteúdo

Todo o conteúdo editorial do portfólio está centralizado na pasta `src/data/`. Para manter a integridade das informações, nenhum dado pessoal, métrica ou stack não confirmada foi inventado.

---

## 1. Publicar Contatos Oficiais (`src/data/contact.ts`)

Abra `src/data/contact.ts` e atualize apenas os canais que deseja tornar públicos, alterando `configured: true`:

```ts
{
  id: "email",
  label: "E-mail",
  displayValue: "contato@isarloiola.com.br",
  href: "mailto:contato@isarloiola.com.br",
  configured: true,
  helperText: "",
}
```

O mesmo padrão vale para `linkedin`, `github` e `whatsapp` (ex.: `https://wa.me/55...`).

> Assim que o canal `email` for marcado como `configured: true`, o formulário de contato passará automaticamente a oferecer o botão **"Abrir no cliente de e-mail"** com o briefing já preenchido.

---

## 2. Adicionar Datas e Marcos na Linha do Tempo (`src/data/timeline.ts`)

Em `src/data/timeline.ts`, ajuste `periodLabel` (ex.: `"2023 — 2025"`), `context` (instituição, empresa ou função) e `highlights` conforme seu histórico oficial.

---

## 3. Atualizar Projetos, Tecnologias e Capturas (`src/data/projects.ts`)

1. Coloque suas capturas de tela reais na pasta `public/projects/` (preferencialmente em formato `.webp` otimizado).
2. No respectivo item em `src/data/projects.ts`:
   - Atualize `screenshot.src` para `"/projects/nome-do-arquivo.webp"`.
   - Atualize `screenshot.isConceptualFallback` para `false` e ajuste `screenshot.caption`.
   - Preencha `confirmedTechnologies` com as tecnologias que você autoriza divulgar (ex.: `["TypeScript", "Next.js", "PostgreSQL"]`).
   - Caso exista demonstração pública, preencha `demo.url`.

> **Lembrete de confidencialidade**: Para o **Sistema de Entregas Técnicas**, publique somente telas devidamente anonimizadas e autorizadas.

---

## 4. Ativar Envio Direto no Formulário (Opcional)

Se desejar que o formulário envie mensagens diretamente sem abrir o cliente de e-mail do visitante:

1. Crie um endpoint HTTP compatível com `POST` JSON (por exemplo, um Cloudflare Worker gratuito ou serviço de formulário).
2. Defina a variável `NEXT_PUBLIC_CONTACT_ENDPOINT` no ambiente de build (ou nas *Repository Variables* do GitHub em `Settings > Secrets and variables > Actions > Variables`).
