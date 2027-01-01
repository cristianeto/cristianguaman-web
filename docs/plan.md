# Plan

Un change de OpenSpec por fila, uno detrás de otro. Cada uno termina en algo que se
puede ver. La carpeta de cada change se crea cuando llega su turno. Ninguno se cierra
sin un `/security-review` sin hallazgos abiertos.

| # | Change | Incluye | Al terminar se puede | Estado |
|---|---|---|---|---|
| 1 | `project-setup` | Next.js, TypeScript, shadcn/ui con Tailwind, ESLint (con límites de arquitectura), Prettier, pruebas, CI, README en inglés y español, LICENSE, GitHub y Vercel | Ver una vista previa publicada | Hecho: publicado el 28/12/2026 |
| 2 | `mockup` | Mockup en HTML de toda la landing: claro y oscuro, escritorio, tablet y móvil, con animaciones de muestra | Aprobar cómo se verá antes de programarlo | Hecho: aprobado el 28/12/2026 |
| 3 | `cloudflare-hosting` | OpenNext y Wrangler, publicación en Cloudflare Workers con vistas previas, prueba de `proxy.ts` y retiro de Vercel | Ver el sitio en Cloudflare, donde sí se permite uso comercial | Hecho (28/12/2026) |
| 4 | `design-and-languages` | Rutas `/es` y `/en`, temas, tipografía, encabezado, pie y base de animación | Cambiar idioma y tema | Hecho (29/12/2026) |
| 5 | `test-environment` | Rama y Worker de test, direcciones cortas y sin vistas previas por rama | Probar en test antes de publicar | Hecho (29/12/2026) |
| 6 | `home-hero` | Portada: retrato de partículas 3D y terminal | Decir "wao" en la primera pantalla | Con la foto desde el 01/01/2027 (`hero-photo`), por publicar |
| 7 | `portfolio` | Lista interactiva y detalle de proyectos | Recorrer los trabajos | Hecho (29/12/2026) |
| 8 | `services` | Cómo te ayudo (seis servicios, la IA primero) y cómo trabajo | Saber qué ofrece | En curso |
| 9 | `portfolio-carousel` | Portafolio en carrusel con capturas, con el nombre «Portafolio» | Ver los trabajos | En curso |
| 10 | `audience-switch` | Selector «reclutador / cliente» que cambia frase, proyectos y servicios | Leer la web según a qué se viene | En curso |
| 11 | `about-experience` | Sobre mí, línea de tiempo y formación; la descarga del CV queda para después | Leer el perfil y la trayectoria | En curso |
| 12 | `contact` | Formulario tipo terminal, correo y redes | Recibir un mensaje | En curso |
| 13 | `header-nav` | Menú del encabezado y botón «Hablemos» | Saltar a cada sección | En curso |
| 14 | `back-to-top` | Flecha de partículas para volver arriba | No desplazarse de vuelta | En curso |
| 15 | `interface-polish` | Zonas de toque, pulsación, líneas y sombras del portafolio | Tocar y leer con comodidad | En curso |
| 16 | `phone-menu` | Menú tipo terminal, sección actual y saltar al contenido | Navegar desde el teléfono | En curso |
| 17 | `one-audience-switch` | Reclutador/Cliente del encabezado solo al salir de la portada | No ver el control dos veces | En curso |
| 18 | `blog` | Artículos en MDX, en `blog.cristianguaman.dev` | Publicar un artículo | Pendiente |
| 19 | `launch` | SEO, Open Graph, sitemap, Lighthouse y dominio | Compartir el enlace real | En curso |
| 20 | `analytics` | Aviso de consentimiento, Google Analytics y privacidad | Saber si el enlace funciona | Publicado el 30/12/2026 |
| 21 | `domain-email` | Activar el correo del dominio propio (paso a mano, sin código) | Escribir y recibir desde el dominio | Pendiente, aplazado |
| 22 | `cv-download` | Botón en la portada para descargar el CV en cada idioma | Que el reclutador se lo lleve | Publicado el 30/12/2026 |
| 23 | `search-console` | Revisar que el sitemap figure como «Correcto» con 4 páginas y que el sitio aparezca en Google (paso a mano) | Que te encuentren | Enviado el 30/12/2026; revisar |

El orden en la página es: portada, portafolio, cómo te ayudo, cómo trabajo, sobre mí,
contacto; el blog, cuando exista, irá antes del contacto.

## Dónde quedamos (30/12/2026)

En `cristianguaman.dev` ya funcionan el dominio, la descarga del CV y la medición (comprobada en
«Tiempo real»). La vista previa en LinkedIn sale bien. Siguiente, en este orden:

1. Clave de Resend: el formulario todavía no envía. **Antes de difundir la dirección.**
2. Redirigir `www.cristianguaman.dev` (hoy no abre).
3. Comprobar en Search Console que el sitemap diga «Correcto».
4. Añadir la dirección al perfil de LinkedIn.
5. Rendimiento en móvil (change aparte, con propuesta).

El pie de página toma el año al publicar: seguirá en 2026 hasta la primera publicación de 2027.

## Para después

- Paleta de comandos (Ctrl+K), cuando ya existan las secciones.
- Testimonios, solo cuando haya reales.

## Contenido pendiente de Cristian

| Qué | Lo necesita el change |
|---|---|
| Foto de frente, con buena luz y fondo liso | 6 |
| De 3 a 6 proyectos reales, con problema, solución y enlaces | 7 |
| Confirmar la descripción de cada servicio y los pasos de trabajo | 8 |
| Experiencia, stack y CV en PDF (español e inglés) | 11 |
| Cuenta y clave de Resend (ver `docs/produccion.md`) | 12 |
| Dominio | 15 |
