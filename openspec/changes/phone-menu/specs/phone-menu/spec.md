# Spec Delta

## Purpose

Llegar a cualquier sección desde cualquier ancho de pantalla.

## ADDED Requirements

### Requirement: Menú en pantallas estrechas

Por debajo de 1280 px el encabezado SHALL ofrecer un menú con las secciones, el contacto y el
cambio de público, y SHALL marcar la sección actual.

#### Scenario: Ir a una sección

- **WHEN** el visitante abre el menú y elige una sección
- **THEN** el menú se cierra y la página llega a esa sección

#### Scenario: Cerrar

- **WHEN** pulsa Escape, el botón de cerrar o fuera del menú
- **THEN** el menú se cierra y el foco vuelve al botón
