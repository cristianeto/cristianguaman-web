# Proposal

## Why

Un cliente o un reclutador todavía no tiene cómo escribir desde la web.

## What Changes

- Sección de contacto al final de la página, con un formulario (nombre, correo y mensaje) que llega
  por correo, y enlaces al correo, LinkedIn y GitHub.
- El título y la frase cambian según el público.
- Contacto pasa por delante del blog en el plan.

Queda fuera: WhatsApp, adjuntos, respuesta automática a quien escribe y protección antispam más
allá de un campo trampa.

## Capabilities

### New Capabilities

- `contact`: escribir al autor.

### Modified Capabilities

Ninguna.

## Impact

`features/contact/`, mensajes, `lib/` (variables de entorno) y `docs/produccion.md`. Dependencias
nueva: Zod (a Resend se llama por HTTP, sin su paquete). A mano: cuenta de Resend y su clave en los dos Workers.
