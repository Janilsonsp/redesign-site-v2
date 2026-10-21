# C3 Surgical Market

Site institucional da C3 Surgical Market, distribuidora de equipamentos médicos e cirúrgicos para hospitais, clínicas e centros cirúrgicos.

**Produção**: https://c3surgicalmarket.com.br

## Stack

- Vite
- React + TypeScript
- Tailwind CSS + shadcn/ui
- React Router
- SSR/prerender no build

## Desenvolvimento

```sh
npm install
npm run dev
```

O servidor local roda em `http://localhost:8080`.

## Build

```sh
npm run build
```

O build gera o site estático em `dist`, incluindo o HTML prerenderizado e o `sitemap.xml`/`robots.txt`.

## Deploy

O deploy é feito na Vercel a partir da branch `main`. Cada push dispara um novo deploy automático.

Configuração em `vercel.json`:

- install: `npm ci`
- build: `npm run build`
- output: `dist`

## SEO e analytics

- Google Search Console: meta de verificação em `index.html`
- Google Analytics 4: `src/lib/analytics.ts`
- Consentimento de cookies (LGPD): `src/components/CookieConsent.tsx`
- Sitemap e robots gerados por `scripts/generate-seo.ts`
