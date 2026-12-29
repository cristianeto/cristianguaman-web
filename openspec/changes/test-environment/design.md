# Design

## Context

Hoy `main` se publica en producción y cada rama sube una versión con su propia dirección.
`estetica-citas` usa un Worker por ambiente.

## Decisions

- **Entorno `test` en `wrangler.jsonc`** y un Worker propio conectado a la rama `test`.
  Alternativa: la dirección de rama de `test`, que mantiene las vistas previas sueltas.
- **Nombres cortos** (`web`, `web-test`, subdominio `cristianguaman`), gratis. Un dominio
  propio queda para `launch`.
- **El nivel superior de `wrangler.jsonc` es producción**, así su comando no cambia.
- **`preview_urls: false`** y sin compilaciones de ramas que no sean la del Worker.

## Risks / Trade-offs

- [Los dos Workers comparten las cuotas de la cuenta] → suficiente para una landing.
- [`test` y `main` se separan] → a `main` solo se llega desde `test`.

## Migration Plan

Crear la rama y el Worker de test, comprobar su dirección y después apagar las vistas
previas. Para volver atrás, borrar el Worker de test y reactivarlas.
