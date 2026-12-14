/**
 * Convierte cada ruta en HTML estático. Solo se ejecuta en Node (build y servidor de
 * desarrollo, desde `vite/plugin-prerender.ts`); nada de este módulo llega al navegador.
 */
import type { ReactElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { Plantilla } from './componentes/Plantilla.tsx'
import { es } from './contenido/es.ts'
import type { Metadatos } from './contenido/tipos.ts'
import { Inicio } from './paginas/Inicio.tsx'
import { Legal } from './paginas/Legal.tsx'
import { NoEncontrada } from './paginas/NoEncontrada.tsx'
import { paginaNoEncontrada, rutas, type IdPagina } from './rutas.ts'
import { COLOR_FONDO, COLOR_TEMA, IMAGEN_COMPARTIR, SITIO_URL } from './sitio.ts'

export interface PaginaRenderizada {
  idioma: string
  cabeza: string
  cuerpo: string
  estado: number
}

const contenido = es
/** Año del pie: se fija al generar el HTML, así que se actualiza con cada despliegue. */
const anio = new Date().getFullYear()

/** URL absoluta a partir de una ruta de la web. */
const absoluta = (ruta: string) => (ruta === '/' ? `${SITIO_URL}/` : `${SITIO_URL}${ruta}`)

function escapar(texto: string): string {
  return texto
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

const metaPropiedad = (propiedad: string, valor: string | number) =>
  `<meta property="${propiedad}" content="${escapar(String(valor))}" />`

/**
 * Datos estructurados de la portada (Person y WebSite). Es el único `<script>` de la web: un
 * bloque de datos que el navegador no ejecuta y que `script-src 'none'` no bloquea. El `<` se
 * escapa para que ningún texto pueda cerrar la etiqueta.
 */
export function jsonLd(): string {
  const { nombre, seo, contacto } = contenido
  const persona = `${SITIO_URL}/#helena`
  const datos = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': persona,
        name: nombre.completo,
        jobTitle: seo.puesto,
        url: absoluta('/'),
        image: absoluta('/img/helena-800.webp'),
        sameAs: contacto.enlaces.map((e) => e.url),
        address: {
          '@type': 'PostalAddress',
          addressLocality: seo.localidad,
          addressRegion: seo.region,
          addressCountry: seo.pais,
        },
        knowsLanguage: seo.idiomas,
      },
      {
        '@type': 'WebSite',
        '@id': `${SITIO_URL}/#web`,
        name: seo.nombreSitio,
        url: absoluta('/'),
        inLanguage: contenido.idioma,
        author: { '@id': persona },
      },
    ],
  }
  return `<script type="application/ld+json">${JSON.stringify(datos).replaceAll('<', '\\u003c')}</script>`
}

interface OpcionesCabeza {
  /** Ruta de la página; sin ella (404) no hay canónica ni Open Graph. */
  url?: string
  /** Valor de `<meta name="robots">`; sin él, la página es indexable. */
  robots?: string
  datosEstructurados?: boolean
  /** Precarga también la Poppins 400 (páginas de texto largo). */
  precargar400?: boolean
}

function cabeza(
  meta: Metadatos,
  { url, robots, datosEstructurados = false, precargar400 = false }: OpcionesCabeza,
): string {
  const compartir =
    url === undefined
      ? []
      : [
          `<link rel="canonical" href="${absoluta(url)}" />`,
          metaPropiedad('og:type', 'website'),
          metaPropiedad('og:site_name', contenido.seo.nombreSitio),
          metaPropiedad('og:locale', 'es_ES'),
          metaPropiedad('og:title', meta.titulo),
          metaPropiedad('og:description', meta.descripcion),
          metaPropiedad('og:url', absoluta(url)),
          metaPropiedad('og:image', absoluta(IMAGEN_COMPARTIR.ruta)),
          metaPropiedad('og:image:width', IMAGEN_COMPARTIR.ancho),
          metaPropiedad('og:image:height', IMAGEN_COMPARTIR.alto),
          metaPropiedad('og:image:alt', contenido.seo.altImagen),
          // X toma el título, la descripción y la imagen de og:.
          '<meta name="twitter:card" content="summary_large_image" />',
        ]
  return [
    `<title>${escapar(meta.titulo)}</title>`,
    `<meta name="description" content="${escapar(meta.descripcion)}" />`,
    robots ? `<meta name="robots" content="${robots}" />` : null,
    ...compartir,
    // Se precarga la Poppins 500 (la del H1). En las legales, casi todo es texto a 400: si esa
    // fuente llega tarde, un párrafo pierde una línea y lo de debajo sube (CLS de hasta 0,005).
    '<link rel="preload" href="/fonts/poppins-500-latin.woff2" as="font" type="font/woff2" crossorigin />',
    precargar400
      ? '<link rel="preload" href="/fonts/poppins-400-latin.woff2" as="font" type="font/woff2" crossorigin />'
      : null,
    '<link rel="icon" href="/favicon.ico" sizes="32x32" />',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml" />',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png" />',
    '<link rel="manifest" href="/manifest.webmanifest" />',
    `<meta name="theme-color" content="${COLOR_TEMA}" />`,
    datosEstructurados ? jsonLd() : null,
  ]
    .filter((linea) => linea !== null)
    .join('\n    ')
}

interface DefinicionPagina {
  meta: Metadatos
  cuerpo: ReactElement
  estado: number
  opciones: OpcionesCabeza
}

function pagina(id: IdPagina): DefinicionPagina {
  switch (id) {
    case 'inicio':
      return {
        meta: contenido.portada.meta,
        cuerpo: <Inicio contenido={contenido} />,
        estado: 200,
        opciones: { url: '/', datosEstructurados: true },
      }
    case 'avisoLegal':
    case 'privacidad':
    case 'cookies': {
      const legal = contenido.legales[id]
      const url = rutas.find((r) => r.pagina === id)!.url
      return {
        meta: legal.meta,
        cuerpo: <Legal pagina={legal} comun={contenido.comun} />,
        estado: 200,
        // Las legales no aparecen en buscadores, pero sus enlaces sí se siguen.
        opciones: { url, robots: 'noindex, follow', precargar400: true },
      }
    }
    case 'noEncontrada':
      return {
        meta: contenido.noEncontrada.meta,
        cuerpo: <NoEncontrada contenido={contenido} />,
        estado: 404,
        opciones: { robots: 'noindex' },
      }
  }
}

function renderizar(id: IdPagina): PaginaRenderizada {
  const { meta, cuerpo, estado, opciones } = pagina(id)
  return {
    idioma: contenido.idioma,
    cabeza: cabeza(meta, opciones),
    cuerpo: renderToStaticMarkup(
      <Plantilla contenido={contenido} anio={anio}>
        {cuerpo}
      </Plantilla>,
    ),
    estado,
  }
}

/** Para el servidor de desarrollo: la ruta pedida o, si no existe, la 404. */
export function renderizarUrl(url: string): PaginaRenderizada {
  const ruta = rutas.find((r) => r.url === url)
  return renderizar(ruta ? ruta.pagina : paginaNoEncontrada.pagina)
}

/**
 * Archivos de texto para buscadores y navegadores, generados con `SITIO_URL` y los textos de
 * `es.ts`. El sitemap solo lleva la portada: las legales son noindex.
 */
export function archivosSeo(): { archivo: string; contenido: string }[] {
  const manifest = {
    name: contenido.seo.nombreSitio,
    short_name: contenido.seo.nombreCorto,
    description: contenido.portada.meta.descripcion,
    lang: contenido.idioma,
    start_url: '/',
    display: 'browser',
    theme_color: COLOR_TEMA,
    background_color: COLOR_FONDO,
    icons: [{ src: '/icon-512.png', sizes: '512x512', type: 'image/png' }],
  }
  return [
    { archivo: 'robots.txt', contenido: `User-agent: *\nAllow: /\n\nSitemap: ${SITIO_URL}/sitemap.xml\n` },
    {
      archivo: 'sitemap.xml',
      contenido:
        '<?xml version="1.0" encoding="UTF-8"?>\n' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
        `  <url><loc>${absoluta('/')}</loc></url>\n` +
        '</urlset>\n',
    },
    { archivo: 'manifest.webmanifest', contenido: `${JSON.stringify(manifest, null, 2)}\n` },
  ]
}

/** Para el build: todas las páginas con su archivo de salida, 404 incluida. */
export function paginasEstaticas(): { archivo: string; pagina: PaginaRenderizada }[] {
  return [...rutas, paginaNoEncontrada].map((r) => ({ archivo: r.archivo, pagina: renderizar(r.pagina) }))
}
