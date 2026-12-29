# Cristian Guamán — web personal

[English](README.md)

Landing page y portafolio bilingüe (español e inglés) de un desarrollador full stack.
**Estado:** base del proyecto; las secciones todavía no están construidas.

## Stack

Next.js (App Router), React, TypeScript, Tailwind CSS, shadcn/ui sobre Base UI, ESLint,
Prettier, Vitest, Playwright con axe y GitHub Actions.

## Cómo empezar

Requiere Node.js 22 (ver `.nvmrc`) y pnpm 10.

```bash
pnpm install
pnpm exec playwright install chromium
pnpm dev
```

| Comando             | Qué hace                                        |
| ------------------- | ----------------------------------------------- |
| `pnpm lint`         | ESLint, con los límites de arquitectura         |
| `pnpm format:check` | Revisa el formato (`pnpm format` lo corrige)    |
| `pnpm typecheck`    | Tipos de rutas y TypeScript                     |
| `pnpm test`         | Pruebas unitarias                               |
| `pnpm e2e`          | Compila y prueba en el navegador, accesibilidad |
| `pnpm build`        | Compilación de producción                       |

## Idiomas y tema

Cada página vive bajo `/en` y `/es`; la raíz sigue el idioma del navegador y recuerda la
elección del visitante. Los textos están en `src/i18n/messages/`. El sitio abre en oscuro y
tiene un tema claro a un clic.

## Hospedaje

Cloudflare Workers con [OpenNext](https://opennext.js.org/cloudflare). Cloudflare compila
`main` en producción y la rama `test` en un Worker de test; a `main` se llega pasando por
`test`. OpenNext no compila en todos los equipos con Windows, así que `pnpm cf:build` se
comprueba en el CI.

## Arquitectura

Organizada por secciones de la página, con pocas capas. Las dependencias van en un solo
sentido y ESLint lo comprueba.

```
app  ->  features  ->  components, content, i18n, lib
```

Una sección nunca importa de otra. Los imports usan el alias `@/`, nunca `../`.
Las carpetas nacen con su primer archivo. Los cambios se planifican antes con
[OpenSpec](https://github.com/Fission-AI/OpenSpec), en `openspec/`.

## Licencia

El código usa la [licencia MIT](LICENSE). Los textos, fotos, CV, nombre y marca personal
quedan reservados y no se pueden reutilizar.
