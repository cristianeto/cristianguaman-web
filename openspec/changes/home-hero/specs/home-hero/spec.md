# Spec Delta

## Purpose

Define la primera pantalla del sitio: la presentación de Cristian y su retrato animado.

## ADDED Requirements

### Requirement: Presentación
La portada SHALL mostrar el nombre, el rol y la frase de presentación en el idioma de la página.

#### Scenario: Sin animaciones ni JavaScript
- **WHEN** la página carga sin ejecutar JavaScript
- **THEN** el nombre, el rol y la frase se leen completos

### Requirement: Terminal
La portada SHALL mostrar una terminal que escribe en qué ayuda Cristian, y MUST ofrecer ese mismo texto completo a los lectores de pantalla.

#### Scenario: Lector de pantalla
- **WHEN** alguien usa un lector de pantalla
- **THEN** recibe las frases completas, sin escritura letra por letra

#### Scenario: Reducir movimiento
- **WHEN** el visitante pide reducir movimiento
- **THEN** la terminal muestra el texto ya escrito

### Requirement: Retrato de partículas
La portada SHALL dibujar un retrato de partículas que no impida usar ni leer el resto de la página.

#### Scenario: Reducir movimiento
- **WHEN** el visitante pide reducir movimiento
- **THEN** el retrato aparece quieto

#### Scenario: Fuera de la vista
- **WHEN** el retrato no se ve o la pestaña está oculta
- **THEN** la animación se detiene

#### Scenario: Pantalla angosta
- **WHEN** la pantalla mide 320 px de ancho
- **THEN** el retrato queda sobre el texto, sin desplazamiento horizontal

### Requirement: Lente con el dedo

En pantallas táctiles, el retrato SHALL mostrar la lente al mantener el dedo sobre él, sin
seleccionar texto ni mover la página mientras se mantiene, y SHALL dejar desplazar la página con
un deslizamiento.

#### Scenario: Mantener y arrastrar

- **WHEN** el visitante mantiene el dedo un instante sobre el retrato y lo arrastra
- **THEN** la lente sigue al dedo, por encima de él, y la página no se mueve ni se selecciona texto

#### Scenario: Deslizar

- **WHEN** el visitante desliza el dedo sobre el retrato sin detenerse
- **THEN** la página se desplaza y la lente no aparece
