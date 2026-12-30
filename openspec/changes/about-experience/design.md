# Design

## Context

`audience-switch` ya muestra contenido según el público con `data-for`.

## Decisions

- **La trayectoria es un dato** en `content/experience.ts`: añadir un empleo es añadir una entrada.
- **Línea horizontal desde 1000 px y vertical en pantallas menores**, con un componente de cliente
  solo para abrir y cerrar el detalle. Sin partículas ni avance automático: el impacto está en la portada.

## Risks / Trade-offs

- [Al nombrar las empresas, los trabajos anónimos del portafolio se pueden relacionar con ellas] →
  decidido por el autor.
