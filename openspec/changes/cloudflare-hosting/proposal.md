# Proposal

## Why

El sitio va a anunciar servicios freelance y el plan Hobby de Vercel no permite uso
comercial.

## What Changes

- La app se publica en Cloudflare Workers con OpenNext y Wrangler, en una cuenta nueva
  solo para la marca personal.
- Workers Builds publica `main` y da una vista previa por rama.
- Se comprueba que `proxy.ts` funciona en OpenNext.
- Se retira el proyecto de Vercel.

Fuera de este change: el dominio propio (`launch`), idiomas y diseño.

## Capabilities

### New Capabilities

Ninguna: cambia el hospedaje, no el comportamiento (`skip_specs: true`).

### Modified Capabilities

Ninguna.

## Impact

`wrangler.jsonc`, `open-next.config.ts`, `package.json`, README y documentos. Dependencias
nuevas: `@opennextjs/cloudflare` y `wrangler`. Pasos a mano en Cloudflare y Vercel.
