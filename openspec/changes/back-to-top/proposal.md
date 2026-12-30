## Why

La página es larga y en el teléfono no hay menú: volver al inicio exige mucho desplazamiento. Además,
tocar `cg_` estando en la portada no lleva arriba.

## What Changes

- Botón redondo con una flecha de partículas, abajo a la derecha. Aparece al bajar de la portada; las
  partículas se mecen y la flecha sube al señalarla o tocarla.
- `cg_` lleva al inicio de la página.

## Capabilities

### New Capabilities

- `back-to-top`: volver al inicio desde cualquier punto de la página.

### Modified Capabilities

Ninguna.

## Impact

- `components/layout/` (botón nuevo y encabezado), mensajes en los dos idiomas y pruebas e2e.
