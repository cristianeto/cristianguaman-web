# Spec Delta

## Purpose

Volver al inicio sin desplazarse por toda la página.

## ADDED Requirements

### Requirement: Volver al inicio

La página SHALL mostrar un botón para volver arriba cuando la portada quede atrás, y `cg_` SHALL
llevar al inicio. Con «reducir movimiento» el salto SHALL ser inmediato.

#### Scenario: Botón

- **WHEN** el visitante baja más de una pantalla y pulsa el botón, con ratón, dedo o teclado
- **THEN** la página vuelve arriba y el botón se oculta

#### Scenario: Marca del encabezado

- **WHEN** el visitante pulsa `cg_` a media página
- **THEN** la página vuelve arriba sin recargar
