# Cristian Guamán — personal website

[Español](README.es.md)

Bilingual (English and Spanish) landing page and portfolio of a full stack developer.
**Status:** project setup; the sections are not built yet.

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui on Base UI, ESLint,
Prettier, Vitest, Playwright with axe and GitHub Actions.

## Getting started

Requires Node.js 22 (see `.nvmrc`) and pnpm 10.

```bash
pnpm install
pnpm exec playwright install chromium
pnpm dev
```

| Command             | What it does                                |
| ------------------- | ------------------------------------------- |
| `pnpm lint`         | ESLint, including the architecture limits   |
| `pnpm format:check` | Prettier check (`pnpm format` fixes)        |
| `pnpm typecheck`    | Route types and TypeScript                  |
| `pnpm test`         | Unit tests                                  |
| `pnpm e2e`          | Build and browser tests, with accessibility |
| `pnpm build`        | Production build                            |

## Languages and theme

Every page lives under `/en` and `/es`; the root follows the browser language and remembers
the visitor's choice. Copy is in `src/i18n/messages/`. The site opens in dark, with a light
theme one click away.

## Hosting

Cloudflare Workers through [OpenNext](https://opennext.js.org/cloudflare). Cloudflare
builds `main` into production and the `test` branch into a test Worker; changes reach `main`
through `test`. OpenNext does not build on every Windows setup, so `pnpm cf:build` is
checked in CI.

## Architecture

Organized by page section, with few layers. Dependencies go one way only, and ESLint
enforces it.

```
app  ->  features  ->  components, content, i18n, lib
```

A feature never imports another feature. Imports use the `@/` alias, never `../`.
Folders are created along with their first file. Plans are written first with
[OpenSpec](https://github.com/Fission-AI/OpenSpec), in `openspec/`.

## License

The code is under the [MIT license](LICENSE). Texts, photographs, résumé, name and
personal brand are reserved and may not be reused.
