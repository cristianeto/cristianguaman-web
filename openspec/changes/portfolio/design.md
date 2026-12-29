# Design

## Context

Hay un único canvas pegado al lateral (arriba en móvil) que hoy dibuja solo el retrato. La
portada está en `test` y aún no en `main`.

## Decisions

- **Proyectos como datos** en `content/projects.ts`, con texto en ambos idiomas: agregar uno es
  agregar una entrada, sin tocar componentes.
- **Acordeón de shadcn/ui** (Base UI), que ya resuelve teclado y lectores de pantalla. Se abre
  con clic, toque o teclado; al pasar el puntero no, porque la lista se mueve bajo el cursor y
  termina abierto otro. Los paneles cerrados siguen
  en el HTML.
- **La figura se elige con un almacén mínimo en `components/motion/`**: cada sección declara la
  suya y el canvas la escucha. Así `portfolio` no importa de `hero`. El motor cambia de destino
  sin reiniciarse, y las partículas viajan de una figura a otra.
- **Cuatro figuras dibujadas en código**, una función cada una: calendario con cruz médica,
  tijeras, marcador con ruta y corchetes de código.
- **Una entrada puede llevar una lista de trabajos** (año y descripción) en lugar de problema y
  solución; la usa «Otros trabajos».
- **La rama sale de `test`**, no de `main`: la sección depende de la portada. Es una excepción a
  la regla de `CLAUDE.md`; el PR va igual a `test`.

## Risks / Trade-offs

- [En móvil la figura ocupa casi media pantalla] → el texto de cada proyecto se mantiene corto.
