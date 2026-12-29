# Spec Delta

## Purpose

Permite que cualquier visitante use el sitio completo en español o en inglés.

## ADDED Requirements

### Requirement: Rutas por idioma
El sitio SHALL publicar cada página bajo `/es` y `/en`, e indicar a los buscadores la alternativa en el otro idioma.

#### Scenario: Navegador en español
- **WHEN** alguien abre la raíz con el navegador en español
- **THEN** llega a `/es`

#### Scenario: Idioma no soportado
- **WHEN** el navegador pide un idioma distinto de español o inglés
- **THEN** llega a `/en`

### Requirement: Cambio de idioma
El visitante SHALL poder cambiar de idioma sin perder la página actual, y el sitio MUST recordar su elección.

#### Scenario: Regreso
- **WHEN** vuelve a la raíz después de elegir un idioma
- **THEN** llega al idioma elegido
