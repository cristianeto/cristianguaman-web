@AGENTS.md

# Web personal de Cristian Guamán

Landing page y portafolio de un desarrollador full stack, en español e inglés, para
conseguir empleo y clientes freelance. Es una **landing, no una web app**: ante la
duda, la solución más simple que se vea y se sienta muy bien.

## Dónde está cada cosa

- Stack, estructura y decisiones técnicas: `openspec/config.yaml`.
- Orden de los cambios y contenido pendiente: `docs/plan.md`.
- Pasos a mano para producción: `docs/produccion.md`.
- Cambios planificados: `openspec/changes/`.
- Cuando exista `AGENTS.md` (lo genera Next.js): leerlo, y la guía en
  `node_modules/next/dist/docs/`, antes de escribir código de Next.js.

## Flujo

- Un change de OpenSpec por sección, uno a la vez, en el orden de `docs/plan.md`.
- **Mockup antes que interfaz:** nada visual se programa sin un mockup aprobado. Sirve
  para aprobar el diseño; su código no se copia a la app. Si un change trae algo que el
  mockup no muestra, su primera tarea es actualizarlo.
- Los mockups **no van en el repositorio**. Se publican como artifact privado y su enlace
  se anota en `projects-docs/cristianguaman/disenio/mockups.md` (en OneDrive de
  Cristian): fecha de la última modificación, nombre y link. Los HTML fuente van en esa
  misma carpeta.
- Antes de programar: propuesta y tareas aprobadas por Cristian.
- Una rama por change (`feat/<tema>`, `fix/<tema>`, `chore/<tema>`), desde `main`,
  con PR hacia `test`. Cuando Cristian lo prueba en test, otro PR de `test` a `main` lo
  publica. A `main` solo se llega desde `test`. Cloudflare (Workers Builds) publica cada
  rama en su Worker; no hay vistas previas por rama. No publicar desde el equipo local
  (`pnpm cf:deploy`).
  El primer commit del repositorio va directo en `main`.
- **Ningún commit, push, PR ni despliegue sin orden expresa.** Una orden no cubre
  el paso siguiente. El merge lo hace siempre Cristian; Claude nunca hace merge.
- Commits y PR en inglés, con Conventional Commits (`feat(hero): add intro animation`).
  Sin línea `Co-Authored-By` y sin "Generated with Claude Code".
- Si un cambio exige un paso a mano (variable, secreto, dominio, panel), se anota en
  `docs/produccion.md` en el mismo commit. Antes de publicar, leerlo completo.
- Al cerrar un hito del plan (cada fila de `docs/plan.md`), correr `/security-review`
  antes de abrir el PR. No se da por cerrado ni se publica con hallazgos abiertos.
- Al cerrar un change, actualizar `docs/plan.md`.

## Arquitectura

Por secciones (feature-based), con pocas capas.

```
src/
├── app/[locale]/   rutas: leen parámetros, definen metadatos y componen
├── features/       una carpeta por sección (hero, about, portfolio, contact, blog)
├── components/     lo que usan dos o más secciones: ui/, motion/, layout/
├── content/        perfil, proyectos y artículos
├── i18n/           idiomas, rutas y mensajes
├── lib/            utilidades y variables de entorno validadas
└── proxy.ts        detección de idioma
```

- Dependencias en un solo sentido: `app` usa `features`; `features` usa `components`,
  `content`, `i18n` y `lib`. Nunca al revés.
- Una sección no importa de otra. Lo que usan dos sube a `components/` o `lib/`.
- Componentes de servidor por defecto; `"use client"` solo en la pieza que anima o
  responde al usuario.
- Solo un archivo de `features/contact/` conoce al proveedor de correo.
- Las dos primeras reglas se comprueban con ESLint en local y en CI.
- Imports con alias: `@/components/...`, `@/features/...`, `@/content/...`,
  `@/i18n/...` y `@/lib/...`. Nunca `../`; `./` solo dentro de la misma carpeta.
- Las carpetas nacen con su primer archivo.

## Licencia

MIT para el código. Los textos, fotos, CV y la marca personal quedan reservados y no se
pueden reutilizar; el `LICENSE` y el README lo dicen.

## SOLID, sin sobrediseñar

### Cuándo revisar

- Antes de crear un archivo: ¿ya existe algo que sirva?
- Antes de cada commit: repasar el código nuevo y **avisar** de lo que no se cumpla.
  Es un aviso, no un bloqueo; Cristian decide.

### Cómo aplicarlo

| Principio | Cuándo | Cómo | Ejemplo |
|---|---|---|---|
| **S** Una responsabilidad | Siempre | El contenido, la lógica y la vista van aparte. Un componente que pasa de unas 200 líneas o mezcla datos, estado y dibujo, se separa. | La sección de proyectos recibe la lista; los datos viven en `content/`. |
| **O** Abierto/cerrado | Listas y variantes que crecen | Agregar un proyecto, red social o comando es agregar un dato, no editar el componente. Las variantes usan un `Record` o `switch` completo. | Nueva red social: una entrada en el arreglo. |
| **L** Sustitución | Al envolver un elemento nativo o tener variantes | La variante acepta las mismas props y conserva el comportamiento (foco, teclado, `disabled`). | Un botón animado sigue siendo un botón. |
| **I** Interfaces pequeñas | Al definir props y funciones | Recibir solo lo que se usa. | La tarjeta recibe título e imagen, no toda la configuración. |
| **D** Invertir dependencias | Solo con un servicio externo | La lógica llama a una función propia; solo un archivo importa al proveedor. | Cambiar Resend toca un archivo. |

### No sobrediseñar

- Sin capas `domain/application/infrastructure`, repositorios ni contenedores.
- Sin interfaces con una sola implementación, salvo el borde con un servicio externo.
- Lo usado en dos lugares se saca a una sola función o componente; lo usado en uno,
  se queda donde está.
- Un archivo cohesivo de 150 líneas es mejor que cinco trocitos artificiales.

## Calidad de la interfaz

- Componentes base con shadcn/ui (Base UI y Tailwind), en `components/ui/`. Antes de
  crear uno, ver si shadcn ya lo tiene. Se añade solo el que se vaya a usar y se
  adapta a la identidad del sitio: no debe verse como el tema por defecto.
- Cada sección se diseña y se prueba en escritorio (1440 px), tablet (768 px) y móvil
  (375 px, sin romperse a 320 px), en claro y oscuro y en los dos idiomas.
- Todo se usa con teclado y con foco visible; contraste WCAG AA.
- Animar solo `transform` y `opacity` (salvo el canvas de partículas), y respetar
  "reducir movimiento". El canvas se carga diferido y se pausa fuera de vista.
- Ningún texto visible fijo en el código: sale de los mensajes o de `content/`.

## Pruebas (ligero)

- Vitest solo donde hay lógica (validación, orden, filtros).
- Playwright con axe para idioma, tema, navegación y contacto.
- Al terminar una tarea: lint, tipos, formato y las pruebas que correspondan.

## Reglas

- Código, nombres y comentarios en inglés; documentos y OpenSpec en español.
- Nada de secretos en el repositorio (es público): solo `.env.example`.
- No inventar experiencia, proyectos, cifras ni testimonios. Lo que sea de ejemplo se
  marca como tal y no se publica en producción.
