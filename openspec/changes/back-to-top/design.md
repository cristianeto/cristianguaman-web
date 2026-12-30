## Decisiones

- El botón es un enlace a `#top`: el navegador hace el salto y el desplazamiento suave que ya
  define `globals.css`, que respeta «reducir movimiento».
- Solo su aparición necesita JavaScript (un `IntersectionObserver`). Sin JavaScript no se muestra
  y `cg_` sigue sirviendo.
- La flecha reutiliza `FigureCanvas` con menos partículas; se detiene oculta y con «reducir
  movimiento».
- Aparece con `opacity` y `transform`. No debe tapar el botón de enviar ni el pie en el teléfono.
