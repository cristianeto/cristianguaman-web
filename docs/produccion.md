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

## Pendiente

- [ ] Mover el sitio a Cloudflare (`cloudflare-hosting`), antes de publicar los servicios
      freelance: el plan Hobby de Vercel es para uso no comercial. Los pasos exactos se
      anotan en ese change. Al final, borrar el proyecto de Vercel.
