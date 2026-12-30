## Context

El sitio no mide nada. Guarda el idioma en una cookie, y el tema y la versión en el navegador. El
formulario envía el correo por Resend, que la página de privacidad también debe nombrar.

## Goals / Non-Goals

**Goals:** consentimiento real, medir el contacto y no penalizar la velocidad.

**Non-Goals:** publicidad, perfiles de visitantes y panel propio.

## Decisions

- **Cargar el script solo tras aceptar**, en lugar de cargarlo siempre con consentimiento
  denegado: nada sale hacia Google sin permiso. Se pierde la estimación de quienes rechazan.
- **Un solo archivo conoce a Google** y expone `track(evento)`, como el correo con Resend. Los
  componentes no saben quién mide.
- **Aviso propio** en `components/`, sin librerías de consentimiento: son dos opciones.
- **Tarjeta tipo terminal en los colores del tema contrario**, abajo a la derecha, por decisión de
  Cristian tras probar la franja. En teléfono tapa los botones de la portada hasta que se responde.
- **Decisión guardada en el navegador** con fecha, para volver a preguntar a los 12 meses.
- **Identificador `G-` en el código:** es público. Solo se usa si el host es el oficial.
- **Sin señales publicitarias:** se desactivan en la configuración.

## Risks / Trade-offs

- Las cifras serán parciales: quien rechaza o usa bloqueador no cuenta.
- El aviso compite con la portada en teléfonos → se aprueba en el mockup y se prueba con e2e.
- El texto de privacidad no es asesoría legal → Cristian lo revisa antes de publicar.
