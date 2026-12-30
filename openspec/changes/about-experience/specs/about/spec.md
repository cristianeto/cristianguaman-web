# Spec Delta

## Purpose

Presentar al autor y, a quien contrata, su trayectoria.

## ADDED Requirements

### Requirement: Sobre mí

La página SHALL mostrar una presentación corta y un enlace a LinkedIn en el idioma elegido.

#### Scenario: Cliente

- **WHEN** se lee la versión cliente
- **THEN** la sección muestra solo la presentación y el enlace

### Requirement: Trayectoria

La versión reclutador SHALL mostrar las etapas en una línea de tiempo, de la más antigua a la más
reciente, con empresa y periodo en cada rótulo, además de formación e idiomas. Al señalar, enfocar o
tocar un rótulo SHALL abrirse en su lugar el detalle: puesto, qué se hizo y tecnologías. SHALL NOT
mostrarse teléfono ni otros datos de contacto del CV.

#### Scenario: Reclutador

- **WHEN** se elige «Soy reclutador»
- **THEN** bajo la presentación aparece la trayectoria

#### Scenario: Detalle

- **WHEN** el puntero deja el rótulo o la tarjeta, o se pulsa Escape
- **THEN** la tarjeta se cierra y vuelve el rótulo
