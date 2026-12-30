# Design

## Context

El canvas ya cambia de figura según la sección, con `StageSection`. El mockup aprobado muestra
cinco servicios; faltan el de IA, la línea de la portada y el cambio en el último paso.

## Decisions

- **Servicios como datos** en `content/services.ts`, con ambos idiomas: agregar uno es agregar
  una entrada. La versión para reclutadores llegará después como otro texto en la misma entrada,
  sin rehacer los componentes.
- **Paneles** (opción C del mockup de opciones): un botón por servicio dentro de su título. El
  avance es una animación CSS de la barra de progreso, sin temporizadores.
- **Cada panel dibuja su figura** con un canvas ligero (`FigureCanvas`), que solo se mueve si el
  panel está abierto y a la vista. El canvas grande queda en la portada y los proyectos.
- **Horizontal desde 1280 px**; por debajo no cabe el texto y se apilan.
- **Figuras dibujadas en código**: burbuja de conversación con destello (IA), navegador, panel de
  aplicación, nodos, velocímetro, capas y escalones (cómo trabajo).
- **La rama sale de `test`**, como en `portfolio`, porque `main` aún no tiene las secciones
  anteriores.

## Risks / Trade-offs

- [El avance automático movería el texto al leer en el teléfono] → allí no avanza solo.
- [Las promesas del proceso comprometen al autor] → ya revisadas: soporte solo en el arranque.
