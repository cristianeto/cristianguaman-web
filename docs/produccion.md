# Para producción

Lo que no llega solo con el código. Cada paso dice qué hacer, cómo comprobarlo y cómo
deshacerlo. Se marca `[x]` con la fecha cuando Cristian confirma que lo hizo.

Si un cambio agrega un paso, se anota aquí en el mismo commit.

## Hecho

- [x] 28/12/2026. **Conectar Vercel** (ya borrado, ver abajo) (`project-setup`): vercel.com → Add New → Project →
      importar `cristianeto/cristianguaman-web`, preset Next.js, sin variables, plan Hobby.
  - Comprobar: https://cristianguaman-web.vercel.app abre. Cada push a `main` publica y
    cada PR crea una vista previa.
  - Deshacer: en Vercel, Settings del proyecto → Git → Disconnect (o borrar el proyecto).

- [x] 28/12/2026. **Publicar en Cloudflare** (`cloudflare-hosting`): cuenta
      `CristianGuamanWeb` → Workers y Pages → Crear → importar el repositorio. Nombre
      `cristianguaman-web`, compilación `pnpm cf:build`, despliegue `pnpm cf:deploy`, vista
      previa `pnpm cf:upload`, compilaciones de vista previa activadas, sin Cloudflare
      Access y sin variables.
  - La app de GitHub «Cloudflare Workers and Pages» debe tener acceso al repositorio
    (github.com/settings/installations → Configure → Select repositories). Sin él, Cloudflare
    muestra «desconectado de tu cuenta de Git» y los push no compilan.
  - Comprobar: https://cristianguaman-web.cristianguamanweb.workers.dev abre. En Dominios,
    las URL de producción y de vista previa deben estar activadas.
  - Deshacer: en el Worker, Configuración → desconectar el repositorio (o borrar el Worker).
- [x] 28/12/2026. **Borrar el proyecto de Vercel** (`cloudflare-hosting`): proyecto → Settings
      → General → Delete Project.
  - Comprobar: https://cristianguaman-web.vercel.app responde 404.
  - Deshacer: volver a importar el repositorio en Vercel.
- [x] 29/12/2026. **Direcciones y ambiente de test** (`test-environment`), en la cuenta
      `CristianGuamanWeb`:
  1. Workers y Pages → Your subdomain → Change → `cristianguaman`.
  2. Worker `cristianguaman-web` → Configuración → General → Nombre → `web`.
  3. Crear el Worker `web-test` importando el repositorio: rama de producción `test`,
     compilación `pnpm cf:build`, despliegue `pnpm cf:deploy --env test`, sin compilaciones
     de vista previa.
  4. En `web`, apagar las compilaciones de ramas que no son de producción.
  - Comprobar: https://web.cristianguaman.workers.dev y
    https://web-test.cristianguaman.workers.dev abren; un push a una rama `feat/` no compila.
  - Deshacer: restaurar los nombres anteriores y borrar `web-test`.

## Pendiente

- [ ] **Clave de Resend** (`contact`), sin ella el formulario no envía:
  1. resend.com → crear la cuenta **con cristian.guaman@icloud.com** (sin dominio verificado solo
     entrega a esa dirección) → API Keys → Create, permiso «Sending access».
  2. En local, `.env.local` con `RESEND_API_KEY=...` y reiniciar `pnpm dev`.
  3. Cloudflare → Worker `web-test` → Configuración → Variables y secretos → añadir el secreto
     `RESEND_API_KEY`. Igual en `web`.
  - Comprobar: enviar el formulario y recibir el correo (mirar también en spam).
  - Deshacer: borrar el secreto y revocar la clave en Resend.
- [ ] **Enlace a Localfino** (`portfolio`): quitado el 29/12/2026 porque el dominio no resolvía.
      Cuando `localfino.com` abra, volver a poner `url: "https://localfino.com"` en
      `src/content/projects.ts`.
  - Comprobar: el portafolio muestra «Visitar localfino.com» y abre.
  - Deshacer: quitar otra vez `url`.
- [ ] **Foto del retrato** (`home-hero`): se publica con la silueta por decisión de Cristian
      (29/12/2026); sustituirla por la foto cuando la tenga.
  - Comprobar: en web-test, la lente del retrato muestra la foto.
  - Deshacer: volver a la silueta.
- [ ] **Vista previa al compartir** (`launch`), tras publicar en `main`: en
      linkedin.com/post-inspector pegar la dirección de `/es` y de `/en`.
  - Comprobar: salen el título, la descripción y la imagen de cada idioma.
  - Deshacer: nada; la herramienta solo vuelve a leer la página.
- [ ] **Google Search Console** (`launch`), **cuando exista el dominio propio**: añadir la propiedad,
      verificarla por DNS en Cloudflare y enviar `sitemap.xml`.
  - Hecho el 30/12/2026: propiedad de dominio verificada, sitemap enviado e indexación pedida para
    `/es` y `/en`.
  - Comprobar (desde el 31/12/2026): el sitemap aparece como «Correcto» (al enviarlo decía «No se
    ha podido obtener») y `site:cristianguaman.dev` en Google muestra las páginas.
  - Deshacer: quitar la propiedad.
- [ ] **Cambiar al dominio propio** (`launch`): `cristianguaman.dev`, comprado el 30/12/2026.
  1. Cloudflare → Worker `web` → Dominios y rutas → añadir `cristianguaman.dev`.
  2. Cuando abra, publicar en `main` el cambio de `SITE_URL` (no antes: la canónica apuntaría a un
     dominio que no responde).
  3. Regla de redirección 301 de `www.cristianguaman.dev` al dominio. La de
     `web.cristianguaman.workers.dev` la hace el código (`src/proxy.ts`).
  - Comprobar: el dominio responde sin `X-Robots-Tag` y la canónica lo nombra.
  - Deshacer: restaurar `SITE_URL` y quitar el dominio y la redirección.

Si cambian el nombre, el cargo o las
áreas de trabajo, regenerar las imágenes para compartir con
`node scripts/share-images.mjs`.
- [x] **Google Analytics** (`analytics`), 30/12/2026. Creado el 30/12/2026: cuenta «Cristian Guamán», propiedad
  `cristianguaman.dev`, identificador ya en el código y medición mejorada con vistas,
  desplazamientos y formularios. Retención en 14 meses, Signals apagado y visita vista en «Tiempo real»; queda el paso 4:
  1. Hecho: propiedad y flujo web creados.
  2. Hecho: identificador en `ANALYTICS_ID` de `src/lib/analytics.ts` (es público).
  3. En la propiedad: retención de datos 14 meses y Google Signals apagado. La «Medición
     mejorada» queda con vistas, desplazamientos y formularios (lo dice la privacidad).
  4. Revisar el texto de la página de privacidad (es un borrador, no asesoría legal).
  - Comprobar: en producción, aceptar el aviso y verse en el informe «Tiempo real».
  - Deshacer: dejar `ANALYTICS_ID` vacío.
- [ ] **Correo del dominio** (`domain-email`), aplazado por Cristian (30/12/2026): activar una
      dirección con el dominio propio. El proveedor se elige cuando se haga.
  - Comprobar: recibir un correo en esa dirección y responderlo desde ella.
  - Deshacer: desactivarlo y borrar sus registros DNS.
