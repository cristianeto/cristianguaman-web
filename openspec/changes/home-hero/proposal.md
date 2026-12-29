# Proposal

## Why

La portada es la primera impresión: debe decir quién es Cristian y en qué ayuda, y mostrar
que cuida la experiencia de usuario.

## What Changes

- Portada según el mockup: saludo, nombre, rol, la frase aprobada y una terminal que escribe.
- Retrato de partículas en un canvas fijo, que las siguientes secciones reutilizarán con
  otras figuras. Sigue al puntero, se dispersa al tocar, deja ver la imagen bajo el cursor y lo recorre una línea de escaneo.
- El retrato usa una **silueta** hasta tener la foto de Cristian.
- Corrige la numeración de la tabla de contenido pendiente en `docs/plan.md`.

Fuera de este change: los botones "Cuéntame tu idea" y "Ver cómo te ayudo" (llegan con sus
secciones), las figuras de otras secciones y el menú.

## Capabilities

### New Capabilities
- `home-hero`: portada, terminal y retrato de partículas.

### Modified Capabilities

Ninguna.

## Impact

`src/features/hero`, `src/components/motion`, mensajes y la página de inicio. Sin
dependencias nuevas ni pasos a mano.
