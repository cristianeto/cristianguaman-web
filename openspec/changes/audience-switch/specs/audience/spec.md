# Spec Delta

## Purpose

Mostrar a cada visitante solo lo que le sirve para decidir.

## ADDED Requirements

### Requirement: Elegir el público

La página SHALL ofrecer las opciones «cliente» y «reclutador» en la portada y, desde 640 px, en el encabezado,
con reclutador primero y por defecto, y SHALL recordar la elección. Sin JavaScript se SHALL leer la
versión de reclutador.

#### Scenario: Cambiar a cliente

- **WHEN** el visitante elige «Soy cliente»
- **THEN** la frase, la terminal, el detalle del portafolio y los servicios cambian sin recargar

#### Scenario: Volver otro día

- **WHEN** un visitante que eligió cliente abre la página de nuevo
- **THEN** ve la versión cliente desde el primer momento

### Requirement: Contenido por público

La versión cliente SHALL mostrar tres servicios sin etiquetas técnicas y la de reclutador cuatro
capacidades con sus tecnologías, en ambos idiomas.

#### Scenario: Comparar

- **WHEN** se cambia de versión
- **THEN** la sección de servicios muestra la lista de ese público, con la IA presente en ambas
