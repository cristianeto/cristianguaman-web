## Why

No se sabe cuántas personas visitan la página, de dónde llegan ni si intentan contactar. Sirve
para saber si el enlace del CV y de LinkedIn funciona.

## What Changes

- Aviso inferior para aceptar o rechazar la medición, con el mismo peso para las dos opciones.
- Google Analytics, que no se carga hasta que el visitante acepta.
- Eventos: envío del formulario, «Hablemos», GitHub, LinkedIn, correo, visita a un proyecto,
  reclutador o cliente e idioma.
- Página de privacidad en los dos idiomas y enlace en el pie para cambiar la decisión.

## Capabilities

### New Capabilities

- `visit-analytics`: consentimiento, medición y privacidad.

### Modified Capabilities

Ninguna.

## Fuera de alcance

- Publicidad, categorías de marketing, mapas de calor y grabación de sesiones.
- Identificar quién visita la página.
- Medir la descarga del CV, que todavía no existe.

## Impact

- `src/components/`, `src/app/[locale]/`, `src/lib/`, mensajes, pruebas e2e y `docs/`.
- Depende de `launch`, que define la dirección oficial.
- Cristian crea la cuenta de Google Analytics y entrega el identificador `G-`.
