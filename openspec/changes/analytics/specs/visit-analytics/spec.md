# Spec Delta

## Purpose

Saber cómo se usa la página sin recoger datos de quien no lo ha permitido.

## ADDED Requirements

### Requirement: Permiso antes de medir

El sitio SHALL pedir permiso en la primera visita, y SHALL NOT cargar ni enviar nada a Google
hasta que el visitante acepte.

#### Scenario: Sin responder

- **WHEN** el visitante no ha respondido al aviso
- **THEN** no hay peticiones ni cookies de Google

#### Scenario: Rechazar

- **WHEN** pulsa «Rechazar»
- **THEN** el aviso se cierra, no se mide y no vuelve a preguntar

### Requirement: Cambiar de decisión

El visitante SHALL poder cambiar su decisión desde cualquier página.

#### Scenario: Retirar el permiso

- **WHEN** había aceptado y ahora rechaza
- **THEN** se deja de medir y se borran las cookies de Google

### Requirement: Aviso accesible y discreto

El aviso SHALL mostrarse abajo, usarse con teclado, en los dos idiomas y temas. En
tablet y escritorio SHALL NOT tapar los botones de la portada; en teléfono puede taparlos hasta que
el visitante responda.

#### Scenario: Teléfono

- **WHEN** el visitante abre la página en un teléfono sin haber respondido
- **THEN** ve el aviso abajo y, al responder, quedan libres los botones de reclutador y cliente

### Requirement: Medir sin datos personales

Con permiso, el sitio SHALL registrar las visitas y las acciones de contacto, proyectos, versión e
idioma, sin enviar el contenido del formulario. Solo SHALL medir en la dirección oficial.

#### Scenario: Enviar el formulario

- **WHEN** un visitante que aceptó envía el formulario
- **THEN** se registra el envío sin nombre, correo ni mensaje

#### Scenario: Ambiente de pruebas

- **WHEN** alguien acepta en `web-test`
- **THEN** no se envía nada a Google

### Requirement: Explicar qué se recoge

El sitio SHALL tener en cada idioma una página de privacidad que diga qué se recoge, para qué,
quién lo trata y cómo pedir el borrado.

#### Scenario: Desde el aviso

- **WHEN** el visitante abre el enlace de privacidad
- **THEN** lee la página en su idioma y puede volver
