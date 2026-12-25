# Danzi · Landing pública

Portal de Danzi y landing comercial de Academy en Astro y Tailwind CSS. El proyecto es autónomo y requiere Node.js 22.23.4 o posterior.

La ruta `/` presenta el ecosistema y permite acceder a Academy. Danzi Student se muestra como próximo producto sin acceso público. La landing comercial vive en `/academy`.

## Desarrollo y compilación

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

`npm run build` genera la web estática en `dist/`. `npm run preview` sirve esa compilación en local. `npm run check` ejecuta Astro Check, el único script de análisis estático del proyecto.

El hosting debe servir `dist/index.html` en `/` y `dist/academy/index.html` en `/academy` y `/academy/`. Comprueba ambas rutas en el despliegue definitivo, incluida la recarga directa. La configuración de hosting se gestiona fuera de este repositorio.

## Configuración antes de publicar

Copia `.env.example` a `.env` y usa URLs absolutas con HTTP o HTTPS.

| Variable | Uso |
| --- | --- |
| `PUBLIC_APP_URL` | URL real de inicio de sesión de Academy. Con el valor configurado, el enlace aparece en la cabecera, el menú móvil y el pie. |
| `SITE_URL` | URL canónica de la landing y base para las URLs absolutas de Open Graph. Configúrala cuando se confirme el dominio público definitivo. |
| `PUBLIC_PRIVACY_URL` | URL del texto de privacidad publicado. |
| `PUBLIC_LEGAL_URL` | URL del aviso legal publicado. |

La página muestra cada enlace opcional únicamente cuando su URL es válida. La configuración de muestra deja pendientes la URL de Academy, el dominio y los textos legales.

«Solicitar una demo» abre el cliente de correo con el asunto y el mensaje inicial preparados para `hola@danzi.app`, la dirección que ya usaba la landing. Comprueba que el buzón recibe solicitudes y quién las atiende antes de publicar.

## Recursos visuales

El logotipo y los iconos proceden de la presentación de Danzi. La imagen editorial generada que ya tenía la landing se sirve en dos tamaños WebP. Su JPG original se conserva para Open Graph. Plus Jakarta Sans se incluye con Fontsource.

Las vistas del panel se obtuvieron renderizando el componente original de Academy del commit `d9659a0` en un montaje local aislado con datos ficticios. La landing remite a la demo para conocer el acceso y el alcance en producción.

Para actualizar las vistas, genera nuevas capturas del panel con una fixture local o una academia de prueba con datos ficticios. Sustituye en `public/assets/` `danzi-academy-dashboard.webp` (escritorio), `danzi-academy-mobile.webp` (vista adaptada a móvil) y `danzi-academy-compact.webp` (recorte superior para la portada). Si cambian las dimensiones o el contenido, actualiza sus atributos y el texto alternativo en `src/components/academy-preview.astro`. Conserva únicamente métricas agregadas y datos de clases ficticias.
