# Helena Serratosa · web personal

Web de Helena Serratosa, desarrolladora de apps web a medida para pymes. Es una sola página con las páginas legales y la 404.

- **0 KB de JavaScript en el navegador:** cada ruta se genera como HTML estático completo al hacer el build.
- Un único CSS (unos 4 KB en gzip), Poppins autoalojada (400 y 500) e imágenes AVIF y WebP.
- No guarda nada en el navegador: ni cookies, ni localStorage, ni IndexedDB.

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
| `test` | Vitest: renderizado en memoria y comprobación de `dist/` (requiere `build`) |

## Arquitectura

- **Pila:** Vite, React (solo en el build), TypeScript, Tailwind CSS v4, lucide-react y Vitest.
- **Prerender:** `vite/plugin-prerender.ts` es un plugin propio, sin dependencias. Al terminar el build carga `src/renderizar.tsx` en Node, renderiza cada ruta con `renderToStaticMarkup` y la escribe en la plantilla `index.html`. En desarrollo sirve las mismas páginas al momento.
- **Textos:** todos están en `src/contenido/es.ts` (la interfaz está en `src/contenido/tipos.ts`), listos para añadir más idiomas.
- **Diseño:** los tokens están en `src/estilos/global.css` (`@theme`): azul marino, crema, crema 2, coñac y coñac claro, sin ningún otro color.

| URL | Archivo |
|---|---|
| `/` | `index.html` |
| `/aviso-legal` | `aviso-legal.html` |
| `/privacidad` | `privacidad.html` |
| `/cookies` | `cookies.html` |
| cualquier otra | `404.html` (estado 404) |

```
src/
  contenido/   textos (es.ts) y su interfaz
  componentes/ cabecera, pie, botón, logotipo, pollito, sección, plantilla
  paginas/     inicio, legal, 404
  estilos/     global.css (Tailwind y tokens)
  renderizar.tsx  ruta → HTML
  rutas.ts        lista de rutas y archivos de salida
vite/plugin-prerender.ts
public/        fuentes, favicon e imágenes
tests/
```

## Variables de entorno

Ninguna.

## Licencias

Poppins se distribuye con la SIL Open Font License 1.1 (`public/fonts/OFL.txt`).
