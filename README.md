# WebCross Website

The official website for WebCross, a local-first browser-control platform.

## Technical Architecture

- Next.js App Router, React, and TypeScript provide the application and rendering layers.
- next-intl manages locale-aware routing and uses the message catalogs in `src/messages`.
- Route modules in `src/app` compose page features from `src/features`. Shared components
  live in `src/components`, site content in `src/content`, and shared styles in `src/styles`.

## Local Development

Use Node.js 22 and the pnpm version declared in `package.json`.

```sh
pnpm install
pnpm dev
```

Open [http://localhost:3000/zh](http://localhost:3000/zh).

```sh
pnpm test
pnpm lint
pnpm build
```

## Deployment URLs

Set these variables in the deployment environment or in local `.env.local`. The public site origins are required at build time. Keep the account and mirror variables on the server.

```dotenv
NEXT_PUBLIC_SITE_URL=https://webcross.ai
NEXT_PUBLIC_SITE_URL_CN=https://webcrossai.cn
NEXT_PUBLIC_CN_ORIGIN_URL=https://cn-origin.webcross.ai
WEBCROSS_ACCOUNT_URL_CN=https://account.webcrossai.cn/
WEBCROSS_ACCOUNT_URL_GLOBAL=https://account.webcross.ai/
WEBCROSS_R2_URL_CN=https://dl-cn.webcross.ai/installers/
```
