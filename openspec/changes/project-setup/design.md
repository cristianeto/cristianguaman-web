# Design

## Context

La carpeta ya tiene `CLAUDE.md`, `docs/`, `openspec/` y `.gitignore`. Node 22.24 y pnpm 10.

## Decisions

- **Generar la app en una carpeta temporal y copiarla**: `create-next-app` no acepta una
  carpeta con archivos y puede escribir su propio `CLAUDE.md`. El nuestro se conserva y se le
  añade la referencia a `AGENTS.md`.
- **ESLint con configuración plana** (`eslint.config.mjs`): `eslint-config-next`
  (core-web-vitals y TypeScript), reglas de accesibilidad `jsx-a11y` recomendadas y
  `eslint-config-prettier` para que no choque con Prettier. Se ejecuta con `eslint .`
  (Next.js 16 ya no trae `next lint`), en local y en CI, sin admitir advertencias.
- **Alias de rutas** en `tsconfig.json` (`@/*` → `src/*`): `@/components`, `@/features`,
  `@/content`, `@/i18n` y `@/lib` (utilidades). `components.json` de shadcn usa los mismos.
  ESLint rechaza los imports que suben de carpeta (`../`); `./` vale dentro de la misma.
- **Husky y lint-staged**: ESLint y Prettier solo sobre los archivos preparados. Tipos y
  pruebas quedan para el CI, para que el commit sea rápido.
- **Límites de arquitectura con `no-restricted-imports` de ESLint**, sin dependencias nuevas.
  Si no alcanza para prohibir imports entre secciones, usar `eslint-plugin-boundaries`.
- **Publicar con la integración de Vercel con GitHub**, no desde GitHub Actions: da vistas
  previas por PR sin guardar tokens.
- **Versiones fijadas** con `.nvmrc`, `packageManager` y el lockfile.

## Risks / Trade-offs

- [El marcador queda público en `main`] → solo dice "en construcción", sin datos personales.
