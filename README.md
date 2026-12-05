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
