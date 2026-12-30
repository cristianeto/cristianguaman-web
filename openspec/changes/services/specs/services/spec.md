# Spec Delta

## Purpose

Explicar a un posible cliente qué puede encargar, si es para él y cómo se trabaja, sin lenguaje
técnico innecesario.

## ADDED Requirements

### Requirement: Servicios

La página SHALL mostrar los servicios en el orden definido, con la IA primero, cada uno con para
quién es, qué incluye y sus tecnologías, en el idioma elegido. El contenido SHALL poder leerse
sin JavaScript.

#### Scenario: Recorrer los servicios

- **WHEN** el visitante posa el mouse, toca o enfoca un panel
- **THEN** ese panel se abre con su detalle y su figura, y los seis nombres siguen visibles

#### Scenario: Avance automático

- **WHEN** la sección está a la vista en una pantalla ancha y nadie interactúa
- **THEN** los paneles se abren por turnos, y se puede pausar y seguir

#### Scenario: Reducir movimiento

- **WHEN** el sistema pide reducir movimiento
- **THEN** los paneles no avanzan solos y las figuras están quietas

### Requirement: Cómo trabajo

La página SHALL mostrar los cuatro pasos en orden: conversación, propuesta por escrito, avances
en un enlace de prueba y publicación con acompañamiento en el arranque.

#### Scenario: Leer el proceso

- **WHEN** el visitante llega a la sección
- **THEN** ve los cuatro pasos numerados en el idioma elegido

### Requirement: La IA en la portada

La portada SHALL mencionar la IA aplicada bajo el rol, con menos peso visual que el nombre y el
rol.

#### Scenario: Primera pantalla

- **WHEN** se abre la página
- **THEN** bajo el rol se lee la línea de IA, también en un teléfono
