# Spec Delta

## Purpose

Que una dirección equivocada no deje al visitante en una pantalla ajena al sitio y sin salida.

## ADDED Requirements

### Requirement: Página de error propia

Una dirección que no existe SHALL responder 404 con una página del sitio, en el idioma de la ruta,
con un enlace al inicio.

#### Scenario: Enlace mal escrito

- **WHEN** el visitante abre `/es/algo-que-no-existe`
- **THEN** ve el aviso en español y puede volver al inicio
