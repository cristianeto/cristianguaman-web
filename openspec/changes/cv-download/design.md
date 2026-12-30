# Design

## Context

La portada es un componente de servidor y oculta cada público con `data-for`. La medición cuenta los
clics de lo marcado con `data-track`, así que no hace falta JavaScript nuevo.

## Decisions

- **Un enlace normal** con `download` hacia `public/cv/cristian-guaman-cv-<idioma>.pdf`. Sin ruta de
  servidor.
- **Marca** `data-track="cv_download"` con el idioma como valor.
- **Los PDF se copian** ya generados desde la carpeta de OneDrive; su generador queda fuera del
  repositorio. Actualizar el CV es reemplazar los dos archivos.
- **Teléfono:** se comprueba leyendo los PDF antes de cada commit que los toque. No se automatiza:
  leer el texto de un PDF pediría una dependencia solo para esto.
- **Buscadores:** los PDF se dejan indexar; son para que los encuentren.

## Risks / Trade-offs

- El correo queda en un PDF público → ya está visible en la sección de contacto.
- Una versión publicada queda en el historial del repositorio → por eso se revisa antes de subir.
- En el teléfono la portada gana una línea → comprobar a 375 y 320 px que el selector no se mueve.
