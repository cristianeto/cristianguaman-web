# Design

## Context

Hoy `main` se publica en Vercel. La app es una página estática. `estetica-citas` ya usa
OpenNext con Workers Builds.

## Decisions

- **OpenNext sobre Workers**, como en `estetica-citas`. Alternativa: exportación estática,
  que dejaría sin servidor al formulario de contacto.
- **Compila Cloudflare (Workers Builds)**, no el equipo local: OpenNext no es del todo
  compatible con Windows y así no se guardan tokens en GitHub.
- **Cache Components y Partial Prefetching desactivados**: OpenNext no los soporta del todo
  y el sitio es estático.
- **`pnpm cf:build` en el CI**: en Windows falla al crear enlaces simbólicos.
- **Un solo Worker**: `main` se despliega; las demás ramas suben una versión con URL de
  vista previa. No hay entorno de prueba aparte porque no hay datos.
- **`account_id` en `wrangler.jsonc`** (no es secreto), para no publicar en otra cuenta.
- **Prueba de `proxy.ts`**: uno mínimo que añade una cabecera, comprobado en la vista
  previa y retirado. Si falla, `design-and-languages` usa `middleware.ts`.
  Resultado (28/12/2026): funciona en Cloudflare; se usa `proxy.ts`.

## Risks / Trade-offs

- [El plan gratuito limita el tiempo de CPU por petición] → las páginas son estáticas; si
  el formulario lo supera, Workers de pago (unos USD 5 al mes, confirmar precio).

## Migration Plan

Publicar en Cloudflare, comprobar la URL y solo entonces borrar el proyecto de Vercel. Para
volver atrás antes de borrarlo basta con seguir usando la URL de Vercel.
