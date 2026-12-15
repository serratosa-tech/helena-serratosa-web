# Helena Serratosa · web personal

Web de Helena Serratosa, desarrolladora full stack de apps web a medida para pymes. Es una sola página, con las páginas legales (aviso legal, privacidad y cookies) y la 404.

- **0 KB de JavaScript en el navegador:** cada ruta se genera como HTML estático completo al hacer el build.
- Un único CSS (6,7 kB en gzip), Poppins autoalojada (400 y 500) e imágenes AVIF y WebP.
- No guarda nada en el navegador: ni cookies, ni localStorage, ni IndexedDB. Sin analítica.
- Cabeceras de seguridad con una CSP estricta que bloquea cualquier script.

| Escritorio (1280 px) | Móvil (360 px) |
|---|---|
| ![Portada en escritorio](docs/capturas/portada-1280.webp) | ![Portada en móvil](docs/capturas/portada-360.webp) |

## Cómo arrancarla

```bash
npm install
npm run dev        # http://localhost:5180
npm run build      # genera dist/
npm run preview    # http://localhost:4180 (sirve dist/ como Cloudflare Pages)
```

| Script | Qué hace |
|---|---|
| `dev` | Servidor de desarrollo en el puerto 5180 |
| `build` | Typecheck y prerender de todas las rutas en `dist/` |
| `preview` | Sirve `dist/` en el puerto 4180, con URLs limpias y la 404 |
| `lint` | ESLint |
| `typecheck` | TypeScript sin emitir |
| `test` | Vitest: renderizado en memoria, comprobación de `dist/` (requiere `build`) y de `public/_headers` |

## Arquitectura: prerender sin JavaScript

- **Pila:** Vite, React (solo en el build), TypeScript, Tailwind CSS v4, lucide-react y Vitest.
- **Prerender:** `vite/plugin-prerender.ts` es un plugin propio, sin dependencias. Al terminar el build carga `src/renderizar.tsx` en Node, renderiza cada ruta con `renderToStaticMarkup` y la escribe en la plantilla `index.html`. También genera `robots.txt`, `sitemap.xml` y `manifest.webmanifest`. En desarrollo sirve las mismas páginas al momento.
- **Sin scripts:** el build falla si un HTML lleva `<script>`. La única excepción es el JSON-LD de la portada (`type="application/ld+json"`), un bloque de datos que el navegador no ejecuta.
- **Textos:** todos están en `src/contenido/es.ts` (la interfaz está en `src/contenido/tipos.ts`), listos para añadir más idiomas. Las páginas legales son datos (apartados, párrafos, listas y tablas) que pinta un solo componente.
- **URL pública:** `SITIO_URL` en `src/sitio.ts` es la única fuente de canónicas, Open Graph, JSON-LD, robots y sitemap.

| URL | Archivo | Indexable |
|---|---|---|
| `/` | `index.html` | Sí (única URL del sitemap) |
| `/aviso-legal` | `aviso-legal.html` | No (`noindex, follow`) |
| `/privacidad` | `privacidad.html` | No (`noindex, follow`) |
| `/cookies` | `cookies.html` | No (`noindex, follow`) |
| cualquier otra | `404.html` (estado 404) | No |

```
src/
  contenido/   textos (es.ts) y su interfaz
  componentes/ cabecera, pie, secciones, botón, logotipo, pollitos…
  paginas/     inicio, legal, 404
  estilos/     global.css (Tailwind y tokens)
  renderizar.tsx  ruta → HTML, cabeza SEO, JSON-LD, robots, sitemap y manifest
  rutas.ts        lista de rutas y archivos de salida
  sitio.ts        URL pública, imagen para compartir y colores del manifest
vite/plugin-prerender.ts
public/        fuentes, favicon, imágenes, CV y _headers
tests/
docs/capturas/ capturas del README
```

## Decisiones de diseño

- **Paleta cerrada:** azul marino, crema, crema 2, coñac y coñac claro (tokens en `@theme`), en proporción 60-30-10 y sin ningún otro color. El coñac solo va sobre fondos claros y el coñac claro solo sobre azul marino; todos los pares cumplen AA.
- **Lo atrevido sale de la escala y el contraste:** H1 gigante con un trazo a mano bajo «pymes», bloques a sangre y tarjetas gigantes, y microinteracciones solo con CSS que respetan `prefers-reduced-motion`.
- **Accesibilidad AA** comprobada con axe en 8 tamaños, de 320 px a 1920 px, con el móvil en horizontal y con la letra del navegador al 200 %, sin scroll horizontal ni texto cortado.
- **CLS ≈ 0:** fuente de respaldo con las métricas ajustadas a Poppins. Se precarga la Poppins 500 en todas las páginas y la 400 en las legales, que son casi todo texto.
- **Legales legibles:** columna de unos 68 caracteres, un H2 por apartado y los datos de la titular en una tabla. Las palabras más largas llevan guiones blandos para partirse bien con la letra al 200 %.

## Pesos (gzip)

| Recurso | Peso |
|---|---|
| HTML de la portada | 6,5 kB |
| HTML de las legales | 2,2-3,9 kB |
| CSS (único, para todas las páginas) | 6,7 kB |
| Poppins 400 + 500 (woff2) | 7,9 + 7,8 kB |
| Pollito de la portada (AVIF, 360 / 720 px) | 9,2 / 17,7 kB |
| JavaScript | 0 kB |

El resto de imágenes (capturas de proyectos, retrato y pollito de Contacto) cargan en diferido.

## SEO

- Canónica, Open Graph (`og:locale` es_ES) y tarjeta `summary_large_image` en cada página indexable o legal; la 404 no lleva ninguna.
- Imagen para compartir de 1200×630 (`public/img/compartir.png`).
- JSON-LD en la portada con `Person` (puesto, foto, LinkedIn, GitHub, Olot, idiomas) y `WebSite`.
- `robots.txt` lo permite todo y apunta al sitemap, que solo lleva la portada.
- `manifest.webmanifest` con el icono de 512 px, `theme-color` azul marino y fondo crema.

## Cabeceras de seguridad (`public/_headers`)

Cloudflare Pages las aplica a cada respuesta estática ([documentación](https://developers.cloudflare.com/pages/configuration/headers/)).

| Cabecera | Valor y motivo |
|---|---|
| `Content-Security-Policy` | `default-src 'self'; script-src 'none'; style-src 'self'; …; frame-ancestors 'none'; upgrade-insecure-requests`: ningún script puede ejecutarse, ni estilos en línea, ni recursos de otros dominios |
| `Strict-Transport-Security` | `max-age=31536000; includeSubDomains` |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `Permissions-Policy` | cámara, micrófono y geolocalización desactivados |
| `Cross-Origin-Opener-Policy` | `same-origin` |

- `/favicon.svg` sustituye la CSP por una propia (`default-src 'none'; style-src 'unsafe-inline'`) porque su `<style>` interno cambia los colores en modo oscuro.
- Caché: `/assets/*` (con hash) inmutable un año; `/fonts/*` e `/img/*`, una semana; el HTML se queda con la de Pages (revalida siempre).
- `X-Robots-Tag: noindex` en el CV en PDF y en las vistas previas de ramas y commits (`https://:version.helenaserratosa.pages.dev/*`), nunca en la producción.

> **No actives Cloudflare Web Analytics** (ni ninguna analítica que inyecte un script). La CSP lo bloquearía y, además, contradice la política de cookies, que dice que la web no usa analítica.
>
> El día que haya dominio propio, cambia `SITIO_URL` en `src/sitio.ts` y añade `X-Robots-Tag: noindex` para `https://helenaserratosa.pages.dev/*`, para que la dirección de Pages no compita con el dominio.

## Variables de entorno

Ninguna.

## Licencias

Poppins se distribuye con la SIL Open Font License 1.1 (`public/fonts/OFL.txt`).
