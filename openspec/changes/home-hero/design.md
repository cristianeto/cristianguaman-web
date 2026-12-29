# Design

## Context

La página muestra un marcador "en construcción". El mockup aprobado tiene el código de
muestra de las partículas; sirve de referencia, no se copia.

## Decisions

- **Canvas 2D propio**, sin Motion ni librerías 3D. Alternativa: three.js, mucho más pesada.
- **El canvas vive en `components/motion/`** porque las demás secciones le pedirán figuras;
  la portada vive en `features/hero/`.
- **Las figuras son datos** (una función de dibujo por figura): añadir una no cambia el motor.
- **Carga diferida** del canvas; el texto se sirve ya renderizado.
- **Se detiene** fuera de vista o con la pestaña oculta, y usa menos partículas en móvil.
- **La foto es un solo archivo**: al recibirla se sustituye la silueta sin tocar el motor.

## Risks / Trade-offs

- [El canvas gasta batería y puede ir lento en móviles] → menos partículas, pausa fuera de
  vista y prueba en el celular de Cristian desde test.
- [La silueta no debe publicarse] → mientras esté en `test`, **ningún cambio pasa de `test`
  a `main`**. Se levanta al poner la foto.
