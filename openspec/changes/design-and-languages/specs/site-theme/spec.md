# Spec Delta

## Purpose

Define los temas oscuro y claro del sitio y cómo se recuerda la elección del visitante.

## ADDED Requirements

### Requirement: Tema oscuro y claro
El sitio SHALL abrir en oscuro, permitir cambiar a claro y recordar la elección sin parpadeo al cargar.

#### Scenario: Primera visita
- **WHEN** alguien entra por primera vez
- **THEN** ve el tema oscuro

#### Scenario: Elección guardada
- **WHEN** elige el tema claro y recarga
- **THEN** la página aparece en claro desde el primer cuadro
