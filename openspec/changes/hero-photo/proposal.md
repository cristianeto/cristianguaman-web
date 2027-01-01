# Proposal

## Why

La portada usaba una silueta hasta tener la foto. Ya está: Cristian eligió y aprobó el mockup el
01/01/2027.

## What Changes

- Las partículas forman el retrato a partir de la foto, sin fondo.
- La lente muestra la foto a color.
- Más puntos en la cabeza, con contraste local, para que el rostro se reconozca; en el tema claro
  la tinta va donde la foto es oscura.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `home-hero`: el retrato es de la foto, no de una silueta.

## Impact

- `public/hero/portrait.webp` (reservada por la licencia), `src/components/motion/`.
- Más partículas que antes: a vigilar en el cambio de rendimiento en móvil.
