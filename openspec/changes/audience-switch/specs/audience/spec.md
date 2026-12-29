# Spec Delta

## Purpose

Mostrar a cada visitante solo lo que le sirve para decidir.

## ADDED Requirements

### Requirement: Elegir el público

La página SHALL ofrecer las opciones «cliente» y «reclutador» en la portada y en el encabezado,
con la versión cliente por defecto, y SHALL recordar la elección. Sin JavaScript se SHALL leer la
versión cliente.

#### Scenario: Cambiar a reclutador

- **WHEN** el visitante elige «Soy reclutador»
- **THEN** la frase, la terminal, el detalle del portafolio y los servicios cambian sin recargar

#### Scenario: Volver otro día

- **WHEN** un visitante que eligió reclutador abre la página de nuevo
- **THEN** ve la versión de reclutador desde el primer momento

### Requirement: Contenido por público

La versión cliente SHALL mostrar tres servicios sin etiquetas técnicas y la de reclutador cuatro
capacidades con sus tecnologías, en ambos idiomas.

#### Scenario: Comparar

- **WHEN** se cambia de versión
- **THEN** la sección de servicios muestra la lista de ese público, con la IA presente en ambas
