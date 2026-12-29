# Design

## Context

Mockup de públicos, pendiente de aprobación. `next-themes` ya resuelve un problema parecido:
aplicar una preferencia guardada antes de pintar.

## Decisions

- **Las dos versiones van en el HTML** y se muestra una según un atributo en `<html>`, puesto por
  un script mínimo antes de pintar. Evita el parpadeo y mantiene las páginas estáticas.
- **Los textos son datos** en `content/` y mensajes; los componentes no saben de públicos salvo
  para elegir la lista.

## Risks / Trade-offs

- [Los buscadores ven ambos textos] → el de reclutador queda oculto y es coherente con la página.
