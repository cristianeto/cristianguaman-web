# Spec Delta

## Purpose

Dejar ver los trabajos de un vistazo y leer el detalle del que interese.

## ADDED Requirements

### Requirement: Portafolio en carrusel

La sección SHALL llamarse «Portafolio» y mostrar los trabajos en un carrusel horizontal, con el
nombre en cada tarjeta y el detalle del que está al frente. Cada trabajo SHALL poder elegirse por
su nombre, también con el teclado. El contenido SHALL poder leerse sin JavaScript.

#### Scenario: Elegir un trabajo

- **WHEN** el visitante posa el mouse sobre una tarjeta
- **THEN** el giro se detiene y debajo se lee su detalle
- **WHEN** pulsa una tarjeta o su nombre, o enfoca el nombre
- **THEN** además pasa al frente
- **WHEN** quita el mouse
- **THEN** el carrusel sigue girando

#### Scenario: Pausar

- **WHEN** el visitante pulsa «Pausar»
- **THEN** el carrusel no gira hasta que pulse «Seguir»

#### Scenario: Reducir movimiento

- **WHEN** el sistema pide reducir movimiento
- **THEN** el carrusel no gira solo

### Requirement: Imagen de cada trabajo

Cada tarjeta SHALL mostrar la captura de la aplicación cuando exista una publicable, y si no, su
figura. Las capturas SHALL NOT mostrar datos de clientes ni pacientes.

#### Scenario: Con y sin captura

- **WHEN** el visitante recorre el carrusel
- **THEN** ve la captura de Citiomed y figuras en los demás
