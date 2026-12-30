# Proposal

## Why

Quien recluta quiere llevarse el CV. Se dejó para después porque faltaba una versión publicable: ya
existe, en español e inglés, sin teléfono, con el dominio y aprobada el 30/12/2026.

## What Changes

- Botón «Descargar CV» / «Download CV» en la portada, junto al selector Reclutador / Cliente, solo
  en la vista de reclutador (mockup, opción A).
- Los dos PDF en el sitio; cada idioma descarga el suyo.
- La descarga se cuenta en la medición, solo con permiso, y la privacidad lo dice.

## Capabilities

### New Capabilities

- `cv-download`: descargar el CV del idioma que se está leyendo.

### Modified Capabilities

Ninguna.

## Impact

- `public/cv/`, `src/features/hero/hero.tsx`, mensajes `Hero` y `Privacy`, e2e.
- El CV queda público en el repositorio y en el sitio: lleva correo y empleos, **nunca teléfono**.
- Sin dependencias nuevas.
