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

export interface PaginaRenderizada {
  idioma: string
  cabeza: string
  cuerpo: string
  estado: number
}

const contenido = es
/** Año del pie: se fija al generar el HTML, así que se actualiza con cada despliegue. */
const anio = new Date().getFullYear()

function escapar(texto: string): string {
  return texto
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
}

function cabeza(meta: Metadatos, indexable: boolean): string {
  return [
    `<title>${escapar(meta.titulo)}</title>`,
    `<meta name="description" content="${escapar(meta.descripcion)}" />`,
    indexable ? null : '<meta name="robots" content="noindex" />',
    // Solo se precarga la Poppins 500, la del H1 de la portada.
    '<link rel="preload" href="/fonts/poppins-500-latin.woff2" as="font" type="font/woff2" crossorigin />',
    '<link rel="icon" href="/favicon.ico" sizes="32x32" />',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml" />',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png" />',
  ]
    .filter((linea) => linea !== null)
    .join('\n    ')
}

function pagina(id: IdPagina): { meta: Metadatos; cuerpo: ReactElement; estado: number } {
  switch (id) {
    case 'inicio':
      return { meta: contenido.portada.meta, cuerpo: <Inicio contenido={contenido} />, estado: 200 }
    case 'avisoLegal':
    case 'privacidad':
    case 'cookies': {
      const legal = contenido.legales[id]
      return { meta: legal.meta, cuerpo: <Legal pagina={legal} comun={contenido.comun} />, estado: 200 }
    }
    case 'noEncontrada':
      return { meta: contenido.noEncontrada.meta, cuerpo: <NoEncontrada contenido={contenido} />, estado: 404 }
  }
}

function renderizar(id: IdPagina): PaginaRenderizada {
  const { meta, cuerpo, estado } = pagina(id)
  return {
    idioma: contenido.idioma,
    cabeza: cabeza(meta, estado === 200),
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

/** Para el build: todas las páginas con su archivo de salida, 404 incluida. */
export function paginasEstaticas(): { archivo: string; pagina: PaginaRenderizada }[] {
  return [...rutas, paginaNoEncontrada].map((r) => ({ archivo: r.archivo, pagina: renderizar(r.pagina) }))
}
