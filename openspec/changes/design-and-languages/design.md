# Design

## Context

Hay una sola página marcador sin idiomas. El diseño aprobado está en `openspec/config.yaml`.

## Decisions

- **next-intl** con `app/[locale]` y `proxy.ts`. Alternativa: diccionarios propios, que
  obligan a rehacer la detección y el formato.
- **next-themes** para aplicar el tema antes de pintar. Alternativa: un script propio.
- **Colores como variables de shadcn/ui** en `globals.css`, para que los componentes los usen
  sin estilos aparte.
- **Fuentes con `next/font`**, sin pedirlas a Google desde el navegador.
- **Motion se instala en el change que lo necesite**; aquí bastan transiciones CSS y la
  media query de reducir movimiento.

## Risks / Trade-offs

- [El verde lima no tiene contraste sobre claro] → en claro se usa `#3d6b08` para texto;
  axe lo comprueba en los dos temas.
