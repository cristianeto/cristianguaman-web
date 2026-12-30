# Proposal

## Why

La web muestra trabajos y capacidades, pero no quién es su autor ni dónde ha trabajado, que es lo
primero que mira un reclutador.

## What Changes

- Sección «Sobre mí» con una presentación corta y el enlace a LinkedIn, para ambos públicos.
- En la versión reclutador, además: línea de tiempo de cinco etapas con el nombre de cada
  empresa, formación e idiomas.
- Todo en español e inglés.

Queda fuera: descarga del CV (se añadirá después), la foto, los cursos y una lista de tecnologías
aparte (ya está en las capacidades del reclutador).

## Capabilities

### New Capabilities

- `about`: quién es y dónde ha trabajado.

### Modified Capabilities

Ninguna.

## Impact

`features/about/`, `content/experience.ts` y mensajes. Depende de `audience-switch`. Sin
dependencias nuevas ni pasos a mano en producción.
