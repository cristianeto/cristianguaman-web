# Para producción

Lo que no llega solo con el código. Cada paso dice qué hacer, cómo comprobarlo y cómo
deshacerlo. Se marca `[x]` con la fecha cuando Cristian confirma que lo hizo.

Si un cambio agrega un paso, se anota aquí en el mismo commit.

## Hecho

- [x] 28/12/2026. **Conectar Vercel** (`project-setup`): vercel.com → Add New → Project →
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

## Pendiente

- [ ] **Borrar el proyecto de Vercel**, antes de publicar los servicios freelance: el plan
      Hobby es para uso no comercial. En Vercel: proyecto → Settings → General → Delete
      Project.
  - Comprobar: https://cristianguaman-web.vercel.app deja de abrir.
  - Deshacer: volver a importar el repositorio (ver «Conectar Vercel»).
