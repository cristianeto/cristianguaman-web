# Proposal

## Why

La web dice qué sabe hacer su autor, pero todavía no muestra ningún trabajo. Quien contrata,
sobre todo para un empleo, necesita ver proyectos reales y con qué están hechos.

## What Changes

- Sección «Proyectos» debajo de la portada, con cuatro entradas en este orden: Citiomed,
  Localfino (reservas para peluquerías y barberías), rastreo vehicular y «Otros trabajos», que resume en
  términos generales trabajos hechos para terceros.
- Lista desplegable: el primero aparece abierto; cada uno muestra problema, solución y
  tecnologías, en texto pensado para reclutadores, en español e inglés.
- Citiomed (https://citiomed.com) y Localfino (https://localfino.com) llevan enlace. La empresa de rastreo y los
  clientes e instituciones de «Otros trabajos» no se nombran.
- La figura de partículas cambia con el proyecto abierto y vuelve a ser el retrato en la portada.

Queda fuera: página propia por proyecto, capturas de pantalla, menú de navegación y las demás
secciones.

## Capabilities

### New Capabilities

- `portfolio`: lista de proyectos, su detalle y la figura que acompaña a cada uno.

### Modified Capabilities

Ninguna.

## Impact

`features/portfolio/`, `content/`, `components/motion/` (cambio de figura), el acordeón de
shadcn/ui y los mensajes. Sin servicios externos ni pasos a mano en producción.
