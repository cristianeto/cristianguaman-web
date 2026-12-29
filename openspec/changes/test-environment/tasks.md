# Tasks

## 1. Código y documentos

- [x] 1.1 Añadir el entorno `test` a `wrangler.jsonc` y apagar `preview_urls`; un despliegue de prueba en seco (`--dry-run`) muestra el nombre correcto en cada entorno
- [x] 1.2 Correr el CI en `test`; un PR hacia `test` lo ejecuta
- [x] 1.3 Actualizar `CLAUDE.md`, `config.yaml`, README y `docs/` con el flujo `feat` → `test` → `main`

## 2. Cloudflare

- [x] 2.1 Crear la rama `test` en GitHub
- [x] 2.2 Cristian cambia el subdominio, renombra el Worker a `web` y crea `web-test` conectado a `test`; las dos direcciones abren
- [ ] 2.3 Apagar las compilaciones de otras ramas en los dos Workers; un push a una rama `feat/` no genera dirección

## 3. Cierre

- [x] 3.1 Correr `/security-review`; no queda ningún hallazgo abierto
