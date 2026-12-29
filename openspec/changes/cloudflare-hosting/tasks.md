# Tasks

## 1. Código

- [x] 1.1 Añadir OpenNext y Wrangler con `wrangler.jsonc` y sus scripts; `pnpm build` y el CI pasan
- [x] 1.2 Añadir el `proxy.ts` de prueba; `pnpm build` pasa
- [x] 1.3 Actualizar README, `CLAUDE.md` y `config.yaml`; no queda Vercel como hospedaje vigente

## 2. Cloudflare

- [x] 2.1 Cristian crea la cuenta nueva e inicia sesión con Wrangler; `wrangler whoami` la muestra
- [ ] 2.2 Conectar Workers Builds al repositorio y anotarlo en `docs/produccion.md`; la rama da una URL de vista previa que abre
- [x] 2.3 Comprobar la cabecera de `proxy.ts` en la vista previa, anotar el resultado y quitar la prueba (28/12/2026: funciona; se comprobó en producción porque el PR 1 ya estaba fusionado)
- [ ] 2.4 Tras el merge, comprobar la URL de producción y borrar el proyecto de Vercel; la URL de Vercel deja de responder

## 3. Cierre

- [x] 3.1 Correr `/security-review`; no queda ningún hallazgo abierto
