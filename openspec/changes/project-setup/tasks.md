# Tasks

## 1. Aplicación

- [x] 1.1 Crear la app Next.js con TypeScript estricto y pnpm sin pisar los archivos existentes; `pnpm build` pasa y `CLAUDE.md` conserva sus reglas
- [x] 1.2 Inicializar shadcn/ui con Base UI (base-nova) en `src/components/ui/`; `pnpm build` pasa
- [x] 1.3 Dejar la página marcador; se ve a 320 px sin desplazamiento horizontal

## 2. Calidad

- [x] 2.1 Configurar ESLint y Prettier; `pnpm lint`, `pnpm typecheck` y `pnpm format:check` pasan
- [x] 2.2 Añadir los límites de arquitectura; un import prohibido de prueba hace fallar `pnpm lint`
- [x] 2.3 Configurar el alias `@/` y prohibir imports con `../`; un `../` de prueba hace fallar `pnpm lint` y `pnpm build` resuelve los alias
- [x] 2.4 Añadir Husky y lint-staged; el hook rechaza un archivo preparado con un error de lint
- [x] 2.5 Configurar Vitest y Playwright con axe; `pnpm test` y `pnpm e2e` pasan con una prueba de la página

## 3. Repositorio

- [x] 3.1 Escribir README en inglés y español y LICENSE (MIT, contenido reservado); los comandos del README funcionan
- [x] 3.2 Añadir el workflow de CI; sus comandos pasan en local

## 4. Publicación (cada paso, con orden expresa)

- [x] 4.1 Crear el repositorio público y subir `main`; el CI queda en verde
- [x] 4.2 Conectar Vercel y anotar los pasos en `docs/produccion.md`; la URL publicada abre

Sin `/security-review` en este change: Cristian decidió omitirlo (28/12/2026).
