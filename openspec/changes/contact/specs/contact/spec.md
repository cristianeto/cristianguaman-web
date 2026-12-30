# Spec Delta

## Purpose

Que un cliente o un reclutador pueda escribir al autor.

## ADDED Requirements

### Requirement: Formulario

La página SHALL ofrecer un formulario con nombre, correo y mensaje que envía el texto al autor, en
el idioma elegido. SHALL avisar de cada campo que falte o no sea válido sin borrar lo escrito.

#### Scenario: Envío correcto

- **WHEN** se envían los tres campos válidos
- **THEN** se confirma el envío

#### Scenario: Fallo

- **WHEN** el mensaje no se puede entregar
- **THEN** se avisa, se conserva lo escrito y se ofrece el correo como alternativa

#### Scenario: Robot

- **WHEN** llega relleno el campo oculto
- **THEN** no se envía nada y la respuesta parece correcta

### Requirement: Límite del mensaje

El mensaje SHALL admitir 500 caracteres como máximo y mostrar, abajo a la derecha del campo, los que
quedan sobre 500. El contador SHALL cambiar de color al quedar 100 o menos, y ponerse en rojo al
quedar 10 o menos.

#### Scenario: Cerca del límite

- **WHEN** quedan 10 caracteres
- **THEN** el contador muestra «10/500» en rojo

### Requirement: Otras vías

La sección SHALL mostrar el correo, LinkedIn y GitHub. SHALL NOT mostrar teléfono.

#### Scenario: Sin formulario

- **WHEN** la persona prefiere no usar el formulario
- **THEN** puede escribir desde cualquiera de los enlaces
