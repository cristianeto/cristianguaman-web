# Spec Delta

## Purpose

Que quien busque el nombre o reciba el enlace encuentre la página correcta y entienda de quién es.

## ADDED Requirements

### Requirement: Indexar solo la dirección oficial

El sitio SHALL publicar sitemap, robots, URL canónica e idiomas alternativos de la dirección
oficial, y SHALL pedir a los buscadores que no indexen cualquier otra dirección.

#### Scenario: Ambiente de pruebas

- **WHEN** un buscador visita `web-test`
- **THEN** recibe la indicación de no indexar

#### Scenario: Dirección oficial

- **WHEN** un buscador visita `/es` en la dirección oficial
- **THEN** puede indexarla y ve su versión canónica y la de inglés

### Requirement: Vista previa al compartir

Cada idioma SHALL ofrecer título, descripción e imagen propios al compartir el enlace.

#### Scenario: Compartir en LinkedIn

- **WHEN** se pega el enlace de `/es`
- **THEN** la vista previa muestra el nombre, el cargo y la imagen en español

### Requirement: Identidad legible por buscadores

La página SHALL declarar como datos estructurados el nombre, el cargo y los perfiles de GitHub y
LinkedIn, sin teléfono.

#### Scenario: Leer los datos

- **WHEN** un buscador analiza la portada
- **THEN** identifica a la persona y sus perfiles
