# Proposal

## Why

Todas las secciones necesitan la misma base: idiomas, temas, tipografía y marco de página,
según el mockup aprobado.

## What Changes

- Rutas `/es` y `/en`, con detección del idioma del navegador y selector.
- Tema oscuro por defecto y tema claro, con la elección recordada.
- Colores y tipografías del mockup aplicados a shadcn/ui.
- Encabezado con marca, idioma y tema, y pie de página.
- Base de movimiento que respeta "reducir movimiento".

Fuera de este change: partículas, terminal, secciones y sus enlaces en el menú.

## Capabilities

### New Capabilities
- `bilingual-content`: idiomas, rutas por idioma y cambio de idioma.
- `site-theme`: tema oscuro y claro.

### Modified Capabilities

Ninguna.

## Impact

`src/app`, `src/i18n`, `src/components/layout` y `src/content`. Dependencias nuevas:
`next-intl` y `next-themes`. Sin pasos a mano en producción.
