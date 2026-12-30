# Design

## Context

`openspec/config.yaml` ya fija Server Action, validación con Zod, campo trampa y Resend.

## Decisions

- **Un solo archivo conoce a Resend**, detrás de una función propia, con `fetch` y sin su paquete.
- **Forma de terminal**, como la de la portada: elegida por el autor entre tres opciones.
- **Sin dominio verificado**, Resend solo entrega al correo de la propia cuenta: la cuenta se crea
  con la dirección que recibe los mensajes. El remitente propio llega con el dominio (`launch`).
- **Sin clave configurada**, el envío responde como fallo: nunca se finge que se entregó.

## Risks / Trade-offs

- [El correo queda público en la web y en el repositorio] → decidido por el autor.
- [Spam] → Turnstile o límite de Cloudflare solo si aparece.
