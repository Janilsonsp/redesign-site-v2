# Métricas C3 Surgical Market

Dashboard privado de acessos do site, publicado em `https://metricas.c3surgicalmarket.com.br`.

## Stack

- Next.js 16 (App Router)
- Auth.js / NextAuth com Google Workspace
- Google Analytics 4 Data API
- Recharts + Tailwind CSS

## Acesso

O login usa Google OAuth e só aceita contas do domínio definido em `ALLOWED_EMAIL_DOMAIN` (padrão: `c3surgicalmarket.com.br`). A validação do domínio é feita no servidor.

A propriedade do GA4 usada pelo painel é configurada em `GA4_PROPERTY_ID` (atualmente `559954983`).

## Variáveis de ambiente

Copie `.env.example` para `.env.local` no desenvolvimento e configure as mesmas variáveis na Vercel:

| Variável | Descrição |
| --- | --- |
| `AUTH_SECRET` | Segredo do Auth.js. Gere com `openssl rand -base64 32` ou `node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"` |
| `AUTH_GOOGLE_ID` | Client ID do OAuth 2.0 (Google Cloud) |
| `AUTH_GOOGLE_SECRET` | Client Secret do OAuth 2.0 |
| `ALLOWED_EMAIL_DOMAIN` | Domínio permitido no login |
| `GA4_PROPERTY_ID` | ID numérico da propriedade do GA4 (Admin → Configurações da propriedade) |
| `GA_SERVICE_ACCOUNT_EMAIL` | E-mail da service account com acesso de Leitor ao GA4 |
| `GA_SERVICE_ACCOUNT_PRIVATE_KEY` | Chave privada da service account (quebras de linha como `\n`) |

### Google Cloud

1. Crie um projeto no Google Cloud e ative a **Google Analytics Data API**.
2. Crie uma **service account**, gere uma chave JSON e use o e-mail/chave nas variáveis `GA_SERVICE_ACCOUNT_*`.
3. No GA4, em **Admin → Acesso à propriedade**, adicione o e-mail da service account como **Leitor**.
4. Crie um **OAuth Client ID** do tipo Web para o login:
   - Authorized JavaScript origin: `https://metricas.c3surgicalmarket.com.br`
   - Redirect URI: `https://metricas.c3surgicalmarket.com.br/api/auth/callback/google`
   - Para desenvolvimento, adicione também `http://localhost:3000/api/auth/callback/google`.
5. Se a tela de consentimento estiver em modo de teste, publique-a como **Internal** para o Workspace.

## Desenvolvimento

```sh
npm install
npm run dev
```

Acesse `http://localhost:3000`.

## Build

```sh
npm run build
npm run typecheck
```

## Deploy

O projeto vive na pasta `metricas` do repositório e é publicado como um projeto separado na Vercel, com **Root Directory** `metricas`.

- Build command: `npm run build`
- Output: `.next` (padrão do Next.js)
- Domínio: `metricas.c3surgicalmarket.com.br`
- DNS: CNAME `metricas` apontando para o destino informado pela Vercel.

O painel usa `noindex` e não deve ser indexado pelo Google.
