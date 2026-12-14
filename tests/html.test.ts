/**
 * Comprueba el HTML prerenderizado de `dist/`. Necesita `npm run build` antes.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { SITIO_URL } from '../src/sitio.ts'
import { comprobarPagina } from './comprobaciones.ts'

const DIST = path.resolve(import.meta.dirname, '../dist')
const ARCHIVOS = ['index.html', 'aviso-legal.html', 'privacidad.html', 'cookies.html', '404.html']

/** Todos los archivos de dist, con su ruta relativa. */
function listar(carpeta: string): string[] {
  return readdirSync(carpeta, { recursive: true, withFileTypes: true })
    .filter((e) => e.isFile())
    .map((e) => path.relative(DIST, path.join(e.parentPath, e.name)))
}

describe('dist/', () => {
  it('existe (ejecuta npm run build antes)', () => {
    expect(existsSync(DIST), 'No hay dist/: ejecuta npm run build antes de npm test').toBe(true)
  })

  describe.runIf(existsSync(DIST)).each(ARCHIVOS)('%s', (archivo) => {
    const html = () => readFileSync(path.join(DIST, archivo), 'utf8')

    it('tiene lang="es", un único H1, title y meta description', () => {
      comprobarPagina(html())
    })

    it('el único <script> es el JSON-LD de la portada', () => {
      const scripts = html().match(/<script\b[^>]*>/gi) ?? []
      expect(scripts).toEqual(archivo === 'index.html' ? ['<script type="application/ld+json">'] : [])
    })

    it('no tiene estilos en línea (la CSP solo admite style-src self)', () => {
      expect(html()).not.toMatch(/<style\b/i)
      expect(html()).not.toMatch(/\sstyle=/i)
    })
  })

  it.runIf(existsSync(DIST))('genera robots.txt, sitemap.xml, manifest y copia _headers', () => {
    for (const f of ['robots.txt', 'sitemap.xml', 'manifest.webmanifest', '_headers']) {
      expect(existsSync(path.join(DIST, f)), f).toBe(true)
    }
  })

  it.runIf(existsSync(DIST))('la imagen para compartir es un PNG de 1200×630', () => {
    const png = readFileSync(path.join(DIST, 'img/compartir.png'))
    expect(png.subarray(1, 4).toString()).toBe('PNG')
    expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630])
  })

  it.runIf(existsSync(DIST))('incluye el CV en PDF que enlaza Contacto', () => {
    expect(existsSync(path.join(DIST, 'cv-helena-serratosa.pdf'))).toBe(true)
  })

  it.runIf(existsSync(DIST))('no contiene ningún archivo JavaScript', () => {
    expect(listar(DIST).filter((f) => /\.(m?js|cjs)$/i.test(f))).toEqual([])
  })

  it.runIf(existsSync(DIST))('dist solo tiene los HTML esperados', () => {
    const htmls = listar(DIST).filter((f) => f.endsWith('.html'))
    expect(htmls.sort()).toEqual([...ARCHIVOS].sort())
  })
})

describe('public/_headers', () => {
  const texto = readFileSync(path.resolve(import.meta.dirname, '../public/_headers'), 'utf8')
  const lineas = texto.split(/\r?\n/)
  /** Reglas: líneas que empiezan sin sangría y no son comentarios. */
  const reglas = lineas.filter((l) => l.trim() !== '' && !/^\s/.test(l) && !l.startsWith('#'))
  /** Cabeceras de una regla concreta. */
  const cabecerasDe = (regla: string) => {
    const inicio = lineas.indexOf(regla)
    const resto = lineas.slice(inicio + 1)
    const fin = resto.findIndex((l) => !/^\s+\S/.test(l))
    return (fin === -1 ? resto : resto.slice(0, fin)).map((l) => l.trim())
  }

  it('cumple los límites de Cloudflare Pages (100 reglas y 2000 caracteres por línea)', () => {
    expect(reglas.length).toBeLessThanOrEqual(100)
    for (const l of lineas) expect(l.length).toBeLessThanOrEqual(2000)
  })

  it('aplica la CSP estricta y las cabeceras de seguridad a todo', () => {
    const todo = cabecerasDe('/*')
    expect(todo).toContain(
      "Content-Security-Policy: default-src 'self'; script-src 'none'; style-src 'self'; img-src 'self' data:; font-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'; upgrade-insecure-requests",
    )
    expect(todo).toContain('Strict-Transport-Security: max-age=31536000; includeSubDomains')
    expect(todo).toContain('X-Content-Type-Options: nosniff')
    expect(todo).toContain('Cross-Origin-Opener-Policy: same-origin')
    expect(todo.some((c) => c.startsWith('Cache-Control'))).toBe(false)
  })

  it('el favicon SVG sustituye la CSP (la quita antes de poner la suya)', () => {
    expect(cabecerasDe('/favicon.svg')).toEqual([
      '! Content-Security-Policy',
      "Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'",
    ])
  })

  it('noindex solo en las vistas previas, nunca en la producción', () => {
    const conNoindex = reglas.filter((r) => cabecerasDe(r).includes('X-Robots-Tag: noindex'))
    expect(conNoindex.sort()).toEqual(['/cv-helena-serratosa.pdf', `https://:version.${new URL(SITIO_URL).host}/*`].sort())
  })
})
