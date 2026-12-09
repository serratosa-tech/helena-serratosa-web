/**
 * Renderiza las páginas en memoria (sin build) con el mismo módulo que usa el prerender.
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { paginasEstaticas, renderizarUrl } from '../src/renderizar.tsx'
import { comprobarPagina } from './comprobaciones.ts'

const plantilla = readFileSync(path.resolve(import.meta.dirname, '../index.html'), 'utf8')
const componer = (p: { cabeza: string; cuerpo: string }) =>
  plantilla.replace('<!--cabeza-->', () => p.cabeza).replace('<!--app-->', () => p.cuerpo)

describe('renderizar', () => {
  it('genera las cinco páginas, 404 incluida', () => {
    expect(paginasEstaticas().map((p) => p.archivo)).toEqual([
      'index.html',
      'aviso-legal.html',
      'privacidad.html',
      'cookies.html',
      '404.html',
    ])
  })

  describe.each(paginasEstaticas())('$archivo', ({ archivo, pagina }) => {
    it('cumple las comprobaciones comunes', () => {
      comprobarPagina(componer(pagina))
    })

    it('tiene el estado correcto y noindex solo en la 404', () => {
      const es404 = archivo === '404.html'
      expect(pagina.estado).toBe(es404 ? 404 : 200)
      expect(pagina.cabeza.includes('noindex')).toBe(es404)
    })

    it('enlaza el favicon y precarga solo la Poppins 500', () => {
      expect(pagina.cabeza).toContain('href="/favicon.svg"')
      expect(pagina.cabeza).toContain('href="/favicon.ico"')
      expect(pagina.cabeza).toContain('href="/apple-touch-icon.png"')
      expect(pagina.cabeza.match(/rel="preload"/g)).toHaveLength(1)
      expect(pagina.cabeza).toContain('poppins-500-latin.woff2')
    })
  })

  it('la portada lleva el H1, la línea de servicios, el botón y las secciones', () => {
    const { cuerpo } = renderizarUrl('/')
    // El H1 se lee entero aunque «pymes» vaya en un span con su trazo decorativo.
    const h1 = cuerpo.match(/<h1[^>]*>(.*?)<\/h1>/s)?.[1] ?? ''
    expect(h1.replace(/<svg.*?<\/svg>/gs, '').replace(/<[^>]+>/g, '')).toBe('Apps web a medida para pymes')
    expect(h1).toMatch(/<svg[^>]*aria-hidden="true"/)
    expect(cuerpo).toContain('Desarrolladora full stack · En remoto')
    for (const s of ['Reservas', 'Paneles de gestión', 'Webs rápidas', 'Hablemos']) expect(cuerpo).toContain(s)
    for (const id of ['inicio', 'servicios', 'proyectos', 'como-trabajo', 'sobre-mi', 'contacto']) {
      expect(cuerpo).toContain(`id="${id}"`)
    }
    expect(cuerpo).toContain('alt=""')
  })

  it('una ruta desconocida devuelve la 404', () => {
    const pagina = renderizarUrl('/no-existe')
    expect(pagina.estado).toBe(404)
    expect(pagina.cuerpo).toContain('Volver a la portada')
  })

  it('no usa almacenamiento del navegador en el código fuente', () => {
    // Recorre src/ en busca de APIs de almacenamiento: la web no guarda nada.
    const fuentes = import.meta.glob('../src/**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true })
    for (const [archivo, codigo] of Object.entries(fuentes)) {
      expect(String(codigo), archivo).not.toMatch(/localStorage|sessionStorage|indexedDB|document\.cookie/)
    }
  })
})
