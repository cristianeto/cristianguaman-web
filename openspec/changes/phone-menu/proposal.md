## Why

Por debajo de 1280 px no hay forma de ir a una sección, y la página mide varias pantallas.

## What Changes

- Menú estilo terminal que sube desde abajo, con las secciones y Reclutador/Cliente.
- Sección actual marcada en el menú y en los enlaces de escritorio.
- Enlace «Saltar al contenido» y etiquetas de 12 px como mínimo.

## Capabilities

### New Capabilities

- `phone-menu`: navegar por secciones en pantallas estrechas.

### Modified Capabilities

Ninguna.

## Impact

- `components/layout/`, mensajes y pruebas e2e. Usa `Dialog` de Base UI, ya instalado.
