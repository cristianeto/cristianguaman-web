## Why

El enlace irá en el CV y en LinkedIn, y la página ya está publicada. Hoy al compartirlo no hay
imagen ni texto propios, no existe `sitemap.xml`, no hay URL canónica, `web-test` se puede indexar
y la página de error es la genérica en inglés.

## What Changes

- Sitemap, robots y URL canónica. La dirección del sitio queda en un solo lugar.
- Solo la dirección oficial se indexa; `web-test` y cualquier otra, no.
- Imagen y texto para compartir, en español e inglés.
- Datos estructurados con nombre, cargo, GitHub y LinkedIn.
- Título y descripción orientados a reclutadores, elegidos entre propuestas.
- Página 404 propia en los dos idiomas e icono para el teléfono.

## Capabilities

### New Capabilities

- `search-and-sharing`: cómo se ve y se encuentra el sitio en buscadores y redes.
- `not-found`: qué ve quien entra a una dirección que no existe.

### Modified Capabilities

Ninguna.

## Fuera de alcance

- Comprar el dominio (tentativo: `cristianguaman.dev`). Cuando exista, se cambia la dirección en
  un solo lugar y se siguen los pasos de `docs/produccion.md`.
- Blog, descarga del CV y posicionar por búsquedas genéricas como «desarrollador freelance».

## Impact

- `src/app/`, `src/proxy.ts`, `src/lib/`, mensajes, `public/`, pruebas e2e y `docs/`.
- Sin dependencias nuevas.
