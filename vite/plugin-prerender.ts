/**
 * Prerender estático sin dependencias.
 *
 * React solo se ejecuta aquí, en Node: `src/renderizar.tsx` convierte cada ruta en HTML
 * y este plugin lo mete en la plantilla `index.html`. Al navegador no llega JavaScript.
 *
 * - build:   al cerrar el bundle del cliente escribe un HTML por ruta en `dist/`
 *            (`index.html`, `aviso-legal.html`, …, `404.html`), falla si alguno lleva `<script>`
 *            (salvo el JSON-LD de la portada, que no se ejecuta) y lista en la consola cada HTML
 *            generado con su tamaño. También escribe robots.txt, sitemap.xml y manifest.webmanifest.
 * - dev:     responde a las navegaciones con la ruta renderizada al momento (404 si no existe).
 * - preview: imita a Cloudflare Pages: URL limpia → `.html`, y lo que no existe → `404.html`.
 */
import { existsSync } from 'node:fs'
import fs from 'node:fs/promises'
import type { IncomingMessage, ServerResponse } from 'node:http'
import path from 'node:path'
import { gzipSync } from 'node:zlib'
import { runnerImport, type Plugin, type ResolvedConfig } from 'vite'

/** Lo que devuelve `src/renderizar.tsx` para cada página. */
interface PaginaRenderizada {
  idioma: string
  cabeza: string
  cuerpo: string
  estado: number
}

interface ModuloRender {
  renderizarUrl(url: string): PaginaRenderizada
  paginasEstaticas(): { archivo: string; pagina: PaginaRenderizada }[]
  archivosSeo(): { archivo: string; contenido: string }[]
}

const MODULO_RENDER = 'src/renderizar.tsx'
const PLANTILLA = 'index.html'
/** Archivos que genera `archivosSeo()`, con su tipo, para servirlos también en desarrollo. */
const TIPOS_SEO: Record<string, string> = {
  '/robots.txt': 'text/plain; charset=utf-8',
  '/sitemap.xml': 'application/xml; charset=utf-8',
  '/manifest.webmanifest': 'application/manifest+json; charset=utf-8',
}

/** Inserta una página renderizada en la plantilla. */
function componerHtml(plantilla: string, pagina: PaginaRenderizada): string {
  const resultado = plantilla
    .replace('<html lang="es">', () => `<html lang="${pagina.idioma}">`)
    .replace('<!--cabeza-->', () => pagina.cabeza)
    .replace('<!--app-->', () => pagina.cuerpo)
  if (resultado.includes('<!--cabeza-->') || resultado.includes('<!--app-->')) {
    throw new Error('La plantilla conserva marcadores sin sustituir.')
  }
  return resultado
}

/**
 * El único `<script>` permitido es el JSON-LD de la portada (`type="application/ld+json"`): un
 * bloque de datos que el navegador no ejecuta. Cualquier otro rompe el build.
 */
function scriptsPermitidos(archivo: string, html: string): boolean {
  const scripts = html.match(/<script\b[^>]*>/gi) ?? []
  if (scripts.length === 0) return true
  return archivo === 'index.html' && scripts.length === 1 && scripts[0] === '<script type="application/ld+json">'
}

function rutaDeLaPeticion(req: IncomingMessage & { originalUrl?: string }): string {
  return decodeURIComponent(new URL(req.originalUrl ?? req.url ?? '/', 'http://localhost').pathname)
}

function enviarHtml(res: ServerResponse, estado: number, html: string): void {
  res.statusCode = estado
  res.setHeader('Content-Type', 'text/html; charset=utf-8')
  res.end(html)
}

function redirigir(res: ServerResponse, destino: string): void {
  res.statusCode = 308
  res.setHeader('Location', destino)
  res.end()
}

export function prerender(): Plugin[] {
  let config: ResolvedConfig

  return [
    {
      name: 'helena:prerender-dev',
      apply: 'serve',
      configureServer(server) {
        // Los componentes solo se cargan en Node, así que Vite no sabe recargar el navegador.
        server.watcher.on('change', (archivo) => {
          if (/[\\/]src[\\/].+\.tsx?$/.test(archivo)) server.ws.send({ type: 'full-reload' })
        })

        server.middlewares.use(async (req, res, next) => {
          const ruta = rutaDeLaPeticion(req)
          if (Object.hasOwn(TIPOS_SEO, ruta)) {
            try {
              const modulo = (await server.ssrLoadModule(`/${MODULO_RENDER}`)) as ModuloRender
              const archivo = modulo.archivosSeo().find((a) => `/${a.archivo}` === ruta)
              if (!archivo) return next()
              res.setHeader('Content-Type', TIPOS_SEO[ruta])
              return res.end(archivo.contenido)
            } catch (error) {
              return next(error)
            }
          }
          const esNavegacion =
            (req.method === 'GET' || req.method === 'HEAD') &&
            (req.headers.accept ?? '').includes('text/html') &&
            path.extname(ruta) === ''
          if (!esNavegacion) return next()

          try {
            const modulo = (await server.ssrLoadModule(`/${MODULO_RENDER}`)) as ModuloRender
            const pagina = modulo.renderizarUrl(ruta)
            const plantilla = await fs.readFile(path.join(server.config.root, PLANTILLA), 'utf8')
            const html = await server.transformIndexHtml(ruta, componerHtml(plantilla, pagina))
            enviarHtml(res, pagina.estado, html)
          } catch (error) {
            if (error instanceof Error) server.ssrFixStacktrace(error)
            next(error)
          }
        })
      },
    },
    {
      name: 'helena:prerender-preview',
      apply: 'serve',
      configurePreviewServer(server) {
        const salida = path.resolve(server.config.root, server.config.build.outDir)
        const pagina404 = path.join(salida, '404.html')

        const servir404 = async (res: ServerResponse) => {
          enviarHtml(res, 404, await fs.readFile(pagina404, 'utf8'))
        }

        server.middlewares.use(async (req, res, next) => {
          if (req.method !== 'GET' && req.method !== 'HEAD') return next()
          const ruta = rutaDeLaPeticion(req)
          const extension = path.extname(ruta)

          if (extension === '.html') {
            const limpia = ruta.slice(0, -'.html'.length)
            return redirigir(res, limpia === '/index' ? '/' : limpia)
          }
          if (extension !== '') return next()
          if (ruta !== '/' && ruta.endsWith('/')) return redirigir(res, ruta.replace(/\/+$/, ''))

          const archivo = path.join(salida, ruta === '/' ? 'index.html' : `${ruta.slice(1)}.html`)
          if (archivo.startsWith(salida + path.sep) && existsSync(archivo)) {
            return enviarHtml(res, 200, await fs.readFile(archivo, 'utf8'))
          }
          return servir404(res)
        })

        // Recursos con extensión que no existen: también 404.html, como en Cloudflare Pages.
        return () => {
          server.middlewares.use((req, res, next) => {
            if (req.method !== 'GET' && req.method !== 'HEAD') return next()
            servir404(res).catch(next)
          })
        }
      },
    },
    {
      name: 'helena:prerender-build',
      apply: 'build',
      configResolved(resuelta) {
        config = resuelta
      },
      async closeBundle() {
        if (this.environment.name !== 'client') return

        const salida = path.resolve(config.root, config.build.outDir)
        const plantilla = await fs.readFile(path.join(salida, PLANTILLA), 'utf8')
        const { module: modulo } = await runnerImport<ModuloRender>(path.join(config.root, MODULO_RENDER), {
          configFile: false,
          root: config.root,
          logLevel: 'error',
          oxc: { jsx: { runtime: 'automatic' } },
        })

        const informe: string[] = []
        for (const { archivo, pagina } of modulo.paginasEstaticas()) {
          const html = componerHtml(plantilla, pagina)
          if (!scriptsPermitidos(archivo, html)) {
            throw new Error(`${archivo} contiene <script>: la web no debe enviar JavaScript.`)
          }
          await fs.writeFile(path.join(salida, archivo), html, 'utf8')
          const kb = (bytes: number) => `${(bytes / 1000).toFixed(2)} kB`
          const destino = path.relative(config.root, path.join(salida, archivo)).replaceAll('\\', '/')
          informe.push(
            `  ${destino.padEnd(24)} ${kb(Buffer.byteLength(html)).padStart(9)} │ gzip: ${kb(gzipSync(html).length).padStart(8)}`,
          )
        }
        config.logger.info(`\n✓ prerender: ${informe.length} páginas HTML sin JavaScript\n${informe.join('\n')}`)

        // robots.txt, sitemap.xml y manifest.webmanifest, generados a partir de SITIO_URL.
        const seo = modulo.archivosSeo()
        for (const { archivo, contenido } of seo) await fs.writeFile(path.join(salida, archivo), contenido, 'utf8')
        config.logger.info(`✓ seo: ${seo.map((a) => a.archivo).join(', ')}`)
      },
    },
  ]
}
