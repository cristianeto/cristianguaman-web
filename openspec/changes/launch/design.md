## Context

Las páginas se generan al compilar y se sirven desde caché; `proxy.ts` ya atiende cada petición de
página. Hoy `/robots.txt` lo responde Cloudflare con su texto automático.

## Goals / Non-Goals

**Goals:** salir al buscar el nombre, verse bien al compartir y cambiar de dominio en un paso.

**Non-Goals:** posicionar búsquedas genéricas, analítica y blog.

## Decisions

- **Dirección en un solo lugar** (`lib/`), no en una variable de entorno: las páginas se generan al
  compilar y el valor es público.
- **No indexar según el host:** `proxy.ts` añade `X-Robots-Tag: noindex` si el host no es el de la
  dirección oficial. Cubre `web-test`, local y, tras comprar el dominio, `workers.dev`, sin
  configurar nada por Worker. Alternativa descartada: una variable por ambiente, que no llega a las
  páginas ya generadas.
- **Imágenes para compartir estáticas** (dos PNG en `public/`), generadas una vez a partir del
  mockup aprobado. Se descarta generarlas al vuelo: añade peso al Worker y su soporte en OpenNext
  habría que probarlo.
- **404** dentro del idioma, con una ruta comodín que llame a `notFound()`.

## Risks / Trade-offs

- Cloudflare podría anteponer o sustituir `robots.txt` → comprobarlo en `web-test`.
- El middleware de OpenNext es experimental → verificar la cabecera en `web-test`, no solo en local.
- Las imágenes estáticas no se actualizan solas si cambia el cargo → anotar cómo regenerarlas.
- Con `workers.dev` como oficial, al cambiar de dominio Google tarda en actualizarse → redirigir la
  dirección anterior.
