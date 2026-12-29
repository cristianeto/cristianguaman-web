# Proposal

## Why

Cristian quiere probar cada cambio en una dirección fija de test antes de publicarlo, en
vez de una dirección nueva por rama y por push.

## What Changes

- Rama `test` y un segundo Worker, `web-test`, que la publica.
- Direcciones cortas: subdominio `cristianguaman` y Worker de producción `web`.
- Los cambios van `feat/*` → PR → `test` → PR → `main`.
- Sin vistas previas por rama: solo quedan las direcciones de test y de producción.
- El CI corre también en `test`.

## Capabilities

### New Capabilities

Ninguna: cambia el despliegue, no el comportamiento (`skip_specs: true`).

### Modified Capabilities

Ninguna.

## Impact

`wrangler.jsonc`, `.github/workflows/ci.yml`, `CLAUDE.md`, `openspec/config.yaml`, README y
documentos. Pasos a mano en Cloudflare.
