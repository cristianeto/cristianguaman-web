# Proposal

## Why

Antes de construir secciones hace falta una base que compile, se revise sola y se publique.

## What Changes

- App Next.js con TypeScript estricto, pnpm, Tailwind y shadcn/ui.
- ESLint con los límites de arquitectura, Prettier, Vitest y Playwright con axe.
- Alias de rutas (`@/...`) obligatorios en los imports.
- Husky y lint-staged antes de cada commit.
- CI en GitHub Actions.
- README en inglés y español, LICENSE y `.gitignore`.
- Repositorio público en GitHub y proyecto en Vercel.

Fuera de este change: idiomas, temas, secciones, diseño visual, capturas del README y dominio.

## Capabilities

### New Capabilities

Ninguna: es configuración y no cambia comportamiento visible (`skip_specs: true`).

### Modified Capabilities

Ninguna.

## Impact

Raíz del repositorio y `src/`. Cuentas de GitHub y Vercel. La página publicada solo muestra
un marcador "en construcción".
