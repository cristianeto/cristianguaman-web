# Spec Delta

## Purpose

Que quien recluta se lleve el CV en el idioma en que está leyendo.

## ADDED Requirements

### Requirement: Descargar el CV

La portada SHALL ofrecer en la vista de reclutador la descarga del CV en PDF del idioma de la
página, y SHALL NOT mostrarla en la vista de cliente.

#### Scenario: En español

- **WHEN** un reclutador pulsa «Descargar CV» en `/es`
- **THEN** se descarga el CV en español

#### Scenario: En inglés

- **WHEN** pulsa «Download CV» en `/en`
- **THEN** se descarga el CV en inglés

#### Scenario: Vista de cliente

- **WHEN** elige «Soy cliente»
- **THEN** el botón no se ve

### Requirement: CV sin teléfono

Los PDF publicados SHALL NOT contener un número de teléfono.

#### Scenario: Revisión antes de subir

- **WHEN** se añade o se cambia un PDF
- **THEN** se lee su texto y no aparece ningún teléfono

### Requirement: Medir la descarga con permiso

El sitio SHALL contar la descarga solo si el visitante aceptó la medición, y la página de privacidad
SHALL mencionarlo.

#### Scenario: Sin permiso

- **WHEN** descarga sin haber aceptado
- **THEN** no se envía nada a Google
