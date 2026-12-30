# Tasks

## 1. Aprobar antes de programar

- [x] 1.1 Mockup de la imagen para compartir y de la 404; Cristian lo aprueba y el enlace queda en
      `mockups.md`
- [x] 1.2 Elegir título y descripción por idioma entre propuestas

## 2. Buscadores

- [x] 2.1 Dirección en un solo lugar, sitemap, robots, canónica e idiomas; e2e sobre su contenido
- [x] 2.2 `noindex` fuera de la dirección oficial; e2e de la cabecera
- [x] 2.3 Datos estructurados; e2e que los lea y compruebe que no hay teléfono

## 3. Compartir y error

- [x] 3.1 Textos, imágenes por idioma e icono; e2e de las etiquetas y de que las imágenes responden
- [x] 3.2 404 propia; e2e del estado 404, el idioma, el enlace al inicio y axe

## 4. Comprobar en `web-test`

- [x] 4.1 Cabecera `noindex`, `robots.txt`, sitemap y 404 con `curl`
- [x] 4.2 Lighthouse (SEO, rendimiento y accesibilidad) en móvil; anotar los resultados

      web-test, móvil, 30/12/2026: rendimiento 59 (LCP 4,3 s, TBT 1.510 ms), accesibilidad 100,
      buenas prácticas 100, SEO 66 (solo por el `noindex` del ambiente de pruebas).

## 5. Cierre

- [x] 5.1 Anotar en `docs/produccion.md`: Search Console, probar la vista previa en LinkedIn y los
      pasos para cambiar al dominio propio
- [x] 5.2 Actualizar `docs/plan.md`
- [x] 5.3 Correr `/security-review` y no dejar hallazgos abiertos
