/**
 * Comprueba el HTML prerenderizado de `dist/`. Necesita `npm run build` antes.
 */
import { existsSync, readdirSync, readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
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

    it('no tiene ninguna etiqueta <script>', () => {
      expect(html()).not.toMatch(/<script\b/i)
    })
  })

  it.runIf(existsSync(DIST))('incluye el CV en PDF que enlaza Contacto', () => {
    expect(existsSync(path.join(DIST, 'cv-helena-serratosa.pdf'))).toBe(true)
  })

  it.runIf(existsSync(DIST))('no contiene ningún archivo JavaScript', () => {
    expect(listar(DIST).filter((f) => /\.(m?js|cjs)$/i.test(f))).toEqual([])
  })

  it.runIf(existsSync(DIST))('ningún HTML de dist tiene <script>', () => {
    const htmls = listar(DIST).filter((f) => f.endsWith('.html'))
    expect(htmls.sort()).toEqual([...ARCHIVOS].sort())
    for (const f of htmls) expect(readFileSync(path.join(DIST, f), 'utf8'), f).not.toMatch(/<script\b/i)
  })
})
