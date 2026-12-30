# Proposal

## Why

La web muestra trabajos, pero no dice qué se le puede encargar a su autor ni cómo es trabajar
con él, que es lo que un posible cliente necesita para escribir.

## What Changes

- Sección «Cómo te ayudo», en tono para clientes, con seis servicios en este orden: IA aplicada,
  Presencia en internet, Sistemas, Integraciones, Mejora de lo existente y Arquitectura de
  soluciones. Son seis paneles en fila con el nombre siempre visible; uno abierto a la vez muestra
  para quién es, qué incluye, tecnologías y su figura de partículas. Avanza solo y se detiene al
  posar el mouse o pausar. En pantallas estrechas se apilan y no avanzan solos.
- Sección «Cómo trabajo» con cuatro pasos. El último promete acompañar en el arranque, no un
  soporte indefinido.
- En la portada, bajo el rol, una línea secundaria: «+ IA aplicada: asistentes, agentes y
  automatización».
- Todo en español e inglés.

Queda fuera: el selector «reclutador / cliente» (change `audience-switch`), el carrusel de
proyectos (change aparte), los botones
de contacto, el menú de navegación, precios y las demás secciones.

## Capabilities

### New Capabilities

- `services`: qué se ofrece, cómo se trabaja y la presencia de la IA en la portada.

### Modified Capabilities

Ninguna.

## Impact

`features/services/`, `features/hero/` (una línea), `content/`, `components/motion/` (figuras) y
los mensajes. Sin dependencias nuevas ni pasos a mano en producción.
