# Spec Delta

## Purpose

Mostrar trabajos reales, con su problema, solución y tecnologías, para que quien visita pueda
valorar la experiencia del autor.

## ADDED Requirements

### Requirement: Lista de proyectos

La página SHALL mostrar los proyectos en el orden definido, con el primero abierto, en el idioma
elegido. Solo uno SHALL estar abierto a la vez.

#### Scenario: Abrir otro proyecto

- **WHEN** el visitante elige otro proyecto con el puntero, el dedo o el teclado
- **THEN** se ve su detalle (problema, solución y tecnologías, o la lista de trabajos) y se cierra
  el anterior

#### Scenario: Sin JavaScript

- **WHEN** la página se lee sin JavaScript
- **THEN** el texto de todos los proyectos está disponible

### Requirement: Enlaces y confidencialidad

Un proyecto SHALL enlazar fuera solo si tiene una dirección pública autorizada. Los proyectos
hechos para terceros sin permiso SHALL NOT nombrar al cliente.

#### Scenario: Proyecto sin enlace

- **WHEN** el proyecto no tiene dirección autorizada
- **THEN** no se muestra ningún enlace

### Requirement: Figura del proyecto

La figura de partículas SHALL representar al proyecto abierto mientras se ve la sección, y SHALL
volver a ser el retrato en la portada. La lente SHALL actuar solo sobre el retrato.

#### Scenario: Cambiar de proyecto

- **WHEN** se abre otro proyecto
- **THEN** las partículas forman su figura; con «reducir movimiento», aparece sin animación
