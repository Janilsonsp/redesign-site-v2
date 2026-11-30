# C3 Surgical Market

Site institucional da C3 Surgical Market, distribuidora de instrumentais, implantes e biomateriais cirúrgicos para hospitais, clínicas e profissionais da saúde.

**Produção:** https://c3surgicalmarket.com.br  
**Preview de aprovação:** https://desenvolvimentov2.c3surgicalmarket.com.br

## Stack

- Vite 5 + React 18 + TypeScript
- Tailwind CSS 3 + shadcn/ui
- React Router 6
- Prerender customizado no build (HTML por rota)
- GA4 com Consent Mode

## Estrutura

- `src/config/site.ts`: contatos, endereço, navegação e links oficiais.
- `src/data/catalog.ts`: catálogo e categorias (fonte única de conteúdo).
- `src/data/products.ts`: catálogo com imagens resolvidas para o front-end.
- `src/pages`: home, catálogo, produto, categoria, privacidade e 404.
- `src/components`: seções e componentes de interface.
- `scripts/generate-seo.ts`: gera `sitemap.xml` e `robots.txt`.
- `scripts/prerender.ts`: gera o HTML estático de cada rota.
- `scripts/optimize-images.ts`: padroniza imagens de produto, logo, favicons e OG.
- `public/images/products`: imagens padronizadas em WebP (400/800/1200 px).

## Desenvolvimento

```sh
npm install
npm run dev
```

O servidor local roda em `http://localhost:8080`.

## Scripts

```sh
npm run dev             # servidor local
npm run build           # build completo com SEO + prerender
npm run preview         # preview do build
npm run typecheck       # checagem de tipos
npm run lint            # ESLint
npm run test            # Vitest
npm run generate:seo    # regenera sitemap.xml e robots.txt
npm run optimize:images # regenera imagens padronizadas em public/
```

## Imagens

As imagens de produto são geradas a partir dos arquivos em `src/assets/products` com o script `npm run optimize:images`.

- Saída: `public/images/products/{slug}-{400|800|1200}.webp`.
- Cards usam fundo branco e `mix-blend-mode: multiply` para padronizar o fundo dos catálogos.
- O logo otimizado fica em `public/brand/logo-c3.png`.
- O OG image fica em `public/og-image.jpg` (1200×630).
- Fotografias de ambiente cirúrgico: `src/assets/medical` → `public/images/medical` (Unsplash License), sempre com legenda de imagem ilustrativa.
- Vídeos ficam em `public/video` e são vinculados ao produto pelo campo `video` em `src/data/catalog.ts`, com poster, player nativo e JSON-LD `VideoObject`.

Os PDFs de catálogo não são publicados no site. Eles servem apenas como referência interna de conteúdo e imagens.

## Deploy e preview

A produção é publicada na Vercel a partir da branch `main`.

Para aprovação do cliente, use a branch `redesign-site-v2` em um projeto Vercel separado, com o domínio:

```text
desenvolvimentov2.c3surgicalmarket.com.br
```

Passos no painel da Vercel:

1. Criar um novo projeto conectado ao repositório.
2. Definir a branch de produção do projeto de preview como `redesign-site-v2`.
3. Adicionar o domínio `desenvolvimentov2.c3surgicalmarket.com.br`.
4. Configurar as variáveis de ambiente abaixo.
5. Fazer o deploy e validar o formulário, o `robots.txt` com `Disallow: /` e o meta `noindex`.
6. Após a aprovação, abrir o PR para `main` e repetir o deploy no projeto de produção.

Variáveis de ambiente do preview:

```env
VITE_SITE_URL=https://desenvolvimentov2.c3surgicalmarket.com.br
VITE_ALLOW_INDEXING=false
VITE_ANALYTICS_ENABLED=false
```

Variáveis de ambiente da produção:

```env
VITE_SITE_URL=https://c3surgicalmarket.com.br
VITE_ALLOW_INDEXING=true
VITE_ANALYTICS_ENABLED=true
VITE_GA_MEASUREMENT_ID=G-DQZGDR3459
```

Com `VITE_ALLOW_INDEXING=false`, o build gera `robots.txt` com `Disallow: /` e as páginas recebem `noindex`, evitando que o preview apareça no Google.

## Ficha técnica e assistente

- Os resumos, perguntas de referência e prompts individuais ficam em `src/data/productKnowledge.ts`.
- O botão **Mostrar ficha técnica** abre um painel com o resumo do produto e um campo de perguntas.
- O assistente é local e determinístico: responde somente com os fatos cadastrados para cada produto e não inventa dados.
- Perguntas fora da base, comerciais, regulatórias ou de conduta clínica são encaminhadas ao atendimento técnico pelo WhatsApp.
- Os prompts estão prontos para uso com uma API de IA, mas nenhuma API externa de IA está conectada no momento.
- As fichas foram resumidas a partir dos catálogos PDF fornecidos e das informações do catálogo C3. Os PDFs não são publicados no site.
- Registros regulatórios e certificações não são respondidos pelo assistente; esses temas são direcionados ao atendimento.
- Produtos com vídeo exibem um selo no card, um atalho **Assistir vídeo** e uma seção própria na página do produto.

## Formulário e contato

O site não possui backend de formulário. O formulário de orçamento monta uma mensagem estruturada e abre o WhatsApp comercial `(11) 98510-9056`.

O rodapé mantém o crédito do desenvolvedor com o WhatsApp `(11) 96642-0960`.

## SEO e analytics

- Google Search Console: meta de verificação em `index.html`.
- GA4: `src/lib/analytics.ts`, com Consent Mode e eventos de produto/lead.
- Consentimento de cookies: `src/components/CookieConsent.tsx`.
- Sitemap e robots: `scripts/generate-seo.ts`.
- HTML prerenderizado com title, description, canonical, OG e JSON-LD por rota.
- Schemas: `Organization`, `LocalBusiness`, `Product`, `BreadcrumbList` e `VideoObject`.

## Segurança e dados

- `credentials/` e `NF/` ficam fora do repositório e não devem ser commitados.
- `.env.local` não é versionado.
- O formulário não armazena dados no site; o contato segue pelo WhatsApp.
