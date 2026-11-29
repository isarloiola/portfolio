# Guia de Publicação no GitHub Pages e Domínio Próprio

Este projeto está configurado para **exportação estática (`output: "export"`)** e publicação gratuita via **GitHub Actions** no **GitHub Pages**.

---

## 1. Publicação Inicial em Subcaminho (`usuario.github.io/repositorio`)

1. Inicialize o Git localmente (se ainda não existir) e crie o repositório no GitHub:
   ```bash
   git init
   git branch -M main
   git add .
   git commit -m "feat: estrutura inicial do portfólio profissional"
   git remote add origin https://github.com/SEU_USUARIO/isar-portfolio.git
   git push -u origin main
   ```
2. No GitHub, acesse **Settings > Pages**:
   - Em **Build and deployment > Source**, selecione **GitHub Actions**.
3. Caso o site fique publicado em um subcaminho (ex.: `https://SEU_USUARIO.github.io/isar-portfolio/`):
   - Vá em **Settings > Secrets and variables > Actions > Variables**.
   - Crie a variável **`NEXT_PUBLIC_BASE_PATH`** com o valor `/isar-portfolio` (substitua pelo nome real do seu repositório).
   - Opcionalmente, defina **`NEXT_PUBLIC_SITE_URL`** com `https://SEU_USUARIO.github.io`.
4. Ao enviar commits para a branch `main` (ou disparar manualmente em **Actions**), o workflow `.github/workflows/deploy.yml` executará:
   - `npm ci`
   - `npm run typecheck`
   - `npm run lint`
   - `npm run test`
   - `npm run build`
   - Publicação da pasta `out/` no GitHub Pages.

> **Importante**: caso o repositório seja `SEU_USUARIO.github.io` (site de usuário na raiz), deixe `NEXT_PUBLIC_BASE_PATH` vazio.

---

## 2. Conexão Futura com o Domínio `isarloiola.com.br`

Quando adquirir o domínio `isarloiola.com.br`:

1. Crie o arquivo `public/CNAME` contendo apenas uma linha:
   ```text
   isarloiola.com.br
   ```
2. Remova ou esvazie a variável `NEXT_PUBLIC_BASE_PATH` nas *Actions Variables* do GitHub (domínio próprio roda na raiz `/`).
3. Atualize `NEXT_PUBLIC_SITE_URL` para `https://isarloiola.com.br`.
4. No painel DNS do registrador (ex.: Registro.br ou Cloudflare), aponte o domínio raiz (`@`) para os IPs oficiais do GitHub Pages:
   - Registros `A`:
     - `185.199.108.153`
     - `185.199.109.153`
     - `185.199.110.153`
     - `185.199.111.153`
   - Registro `CNAME` para `www`: `SEU_USUARIO.github.io`
5. Em **Settings > Pages > Custom domain** no GitHub, informe `isarloiola.com.br` e marque **Enforce HTTPS** após a emissão do certificado TLS.
