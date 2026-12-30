# Proposal

## Why

Un cliente y un reclutador buscan cosas distintas y hoy leen lo mismo: seis servicios, mucho
texto y una mezcla de lenguaje comercial y técnico.

## What Changes

- Botón «Soy reclutador / Soy cliente» en la portada y, pequeño, en el encabezado. Sin elegir,
  se ve la de reclutador, porque las primeras visitas llegarán por el CV; la elección se recuerda.
- Cambia la frase y la terminal de la portada, el detalle del portafolio y la lista de servicios.
- Cliente: tres servicios (IA, Tu negocio en internet, Sistemas a tu medida) con menos texto y
  sin etiquetas técnicas, y una línea para quien ya tiene un sistema. Proyectos contados como
  «Antes / Ahora».
- Reclutador: cuatro capacidades (Frontend, Backend y datos, IA aplicada, Arquitectura y
  entrega) con .NET, Java Spring Boot, Node.js, Angular, React, SQL Server, Oracle, MySQL,
  PostgreSQL, MongoDB, Claude, OpenAI y AWS, y los textos técnicos actuales del portafolio.

Queda fuera: descarga del CV, LinkedIn, «Cómo trabajo» (igual para ambos) y enlaces que abran
directamente una versión.

## Capabilities

### New Capabilities

- `audience`: elegir para quién se lee la web.

### Modified Capabilities

Ninguna archivada; reemplaza la lista de seis de `services`.

## Impact

`components/layout/`, `features/hero|portfolio|services/`, `content/` y mensajes. Depende de
`portfolio-carousel`. Sin dependencias nuevas ni pasos a mano en producción.
