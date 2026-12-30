# Design

## Context

Mockup aprobado: «proyectos en carrusel». `services` ya aporta `FigureCanvas` y `useMediaQuery`.

## Decisions

- **Giro con `transform` y `opacity`** sobre las tarjetas, sin librerías.
- **Todos los detalles ocupan la misma celda** y solo se ve el del frente: la altura no cambia al
  girar y la página no salta, así que también puede girar en el teléfono.
- **La captura es un dato** del proyecto (`image`); sin ella se dibuja `figure`. Se sirve con
  `next/image` desde `public/`.
- **Se retira lo que sobre**: acordeón, `StageSection` y `figure-store` si solo queda la portada.

## Risks / Trade-offs

- [La captura envejece si Citiomed cambia] → se reemplaza el archivo.
- [Movimiento continuo que distrae] → se detiene al interactuar, hay pausa y respeta «reducir
  movimiento».
