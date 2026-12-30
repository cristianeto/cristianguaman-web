# Spec Delta

## Purpose

Cambiar de público desde cualquier punto sin ver el control dos veces.

## ADDED Requirements

### Requirement: Un solo control a la vista

El encabezado SHALL mostrar Reclutador/Cliente solo cuando los botones de la portada no se vean.

#### Scenario: Bajar de la portada

- **WHEN** el visitante baja hasta otra sección
- **THEN** el control aparece en el encabezado, sin mover el resto
