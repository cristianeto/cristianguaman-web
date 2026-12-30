# Proposal

## Why

La lista actual no enseña las aplicaciones: un visitante lee sobre ellas pero no las ve. Además,
la sección se titula «Proyectos» y debe llamarse «Portafolio».

## What Changes

- La lista pasa a un carrusel que gira en horizontal, con la tarjeta del frente destacada y su
  detalle debajo. Se detiene al posar el mouse, tocar o pausar.
- Citiomed muestra una captura de su página pública. Localfino, Rastreo vehicular y Otros
  trabajos muestran su figura de partículas.
- La sección se llama «Portafolio» (en inglés, «Portfolio»), con «trabajos» / «work» como
  antetítulo. En el código ya se llama así; cada entrada sigue siendo un proyecto.
- La figura grande de partículas queda solo en la portada.

Queda fuera: la captura de Localfino (cuando su sitio abra), los textos para clientes
(`audience-switch`) y capturas de pantallas internas.

## Capabilities

### New Capabilities

- `portfolio`: cómo se recorren y se ven los trabajos.

### Modified Capabilities

Ninguna: las especificaciones de `portfolio` aún no están archivadas; esta las reemplaza.

## Impact

`features/portfolio/`, `content/projects.ts`, `components/motion/` (se retira lo que deje de
usarse), `components/ui/accordion.tsx` (se retira), mensajes y una imagen en `public/`. Depende de
`services`. Sin dependencias nuevas ni pasos a mano en producción.
