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

    it('tiene el estado correcto y noindex en todo menos la portada', () => {
      const es404 = archivo === '404.html'
      expect(pagina.estado).toBe(es404 ? 404 : 200)
      const robots = pagina.cabeza.match(/<meta name="robots" content="([^"]*)"/)?.[1]
      expect(robots).toBe(
        archivo === 'index.html' ? undefined : es404 ? 'noindex' : 'noindex, follow',
      )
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

  it('la portada lleva los tres servicios y los tres proyectos', () => {
    const { cuerpo } = renderizarUrl('/')
    for (const s of ['Sistemas de reservas', 'Paneles de gestión', 'Webs rápidas']) {
      expect(cuerpo).toMatch(new RegExp(`<h3[^>]*>${s}</h3>`))
    }
    for (const p of ['Basalto', 'Lumbra Pilates', 'Obaga']) expect(cuerpo).toMatch(new RegExp(`<h3[^>]*>${p}</h3>`))
    expect(cuerpo).toContain('Lo que puedo construir para tu negocio')
    for (const p of ['Reservas 24/7', 'Avisos automáticos', 'Lista de espera']) expect(cuerpo).toContain(`>${p}</li>`)
    expect(cuerpo).toContain('>Estudio de pilates</p>')
    expect(cuerpo).toContain('En desarrollo')
    // Obaga: logotipo de texto y lema en catalán, marcado con su idioma; ya no hay contorno.
    expect(cuerpo).toMatch(/<p lang="ca" [^>]*text-conac-claro[^>]*>Cases rurals a la Garrotxa<\/p>/)
    const proyectos = cuerpo.slice(cuerpo.indexOf('id="proyectos"'), cuerpo.indexOf('id="como-trabajo"'))
    expect(proyectos).not.toContain('numero-contorno')
  })

  it('Cómo trabajo: cuatro pasos numerados con cifras decorativas y el botón claro a Contacto', () => {
    const { cuerpo } = renderizarUrl('/')
    const seccion = cuerpo.slice(cuerpo.indexOf('id="como-trabajo"'), cuerpo.indexOf('id="sobre-mi"'))
    expect(seccion).toContain('Un proceso claro, de la primera conversación a la publicación.')
    expect(seccion).toContain('<ol')
    const cifras = [...seccion.matchAll(/<span aria-hidden="true" class="numero-contorno[^"]*">(\d+)<\/span>/g)]
    expect(cifras.map((m) => m[1])).toEqual(['01', '02', '03', '04'])
    for (const t of ['Entiendo tu negocio', 'Desarrollo con IA, supervisado por mí', 'Probado en móvil y escritorio', 'Seguridad revisada por mí']) {
      expect(seccion).toMatch(new RegExp(`<h3[^>]*>${t}</h3>`))
    }
    expect(seccion).toMatch(/<a href="#contacto" class="[^"]*bg-crema text-azul-marino[^"]*">Cuéntame tu proyecto/)
  })

  it('Sobre mí: retrato en diferido, con tamaño y texto alternativo, y la línea de datos', () => {
    const { cuerpo } = renderizarUrl('/')
    const img = cuerpo.match(/<img [^>]*src="\/img\/helena-400\.webp"[^>]*>/)?.[0] ?? ''
    expect(img).toContain('alt="Retrato de Helena Serratosa"')
    expect(img).toContain('loading="lazy"')
    expect(img).toContain('width="400"')
    expect(img).toContain('height="400"')
    for (const d of ['Olot (Girona)', 'En remoto', 'Español y catalán']) expect(cuerpo).toContain(`<li>${d}</li>`)
  })

  it('Contacto: correo, CV para descargar y pollito decorativo', () => {
    const { cuerpo } = renderizarUrl('/')
    const seccion = cuerpo.slice(cuerpo.indexOf('id="contacto"'))
    expect(seccion).toMatch(/<h2[^>]*>Hablemos<\/h2>/)
    expect(seccion).toContain('href="mailto:serratosah@gmail.com"')
    expect(seccion).toContain('serratosah@<wbr/>gmail.com')
    expect(seccion).toMatch(/<a href="\/cv-helena-serratosa\.pdf" download="" [^>]*>Descargar CV \(PDF\)/)
    expect(seccion).toMatch(/<img [^>]*src="\/img\/pollito-saludando-320\.webp"[^>]*alt=""[^>]*loading="lazy"/)
  })

  it('los enlaces externos se abren en otra pestaña de forma segura y lo anuncian', () => {
    const { cuerpo } = renderizarUrl('/')
    const externos = [...cuerpo.matchAll(/<a [^>]*target="_blank"[^>]*>.*?<\/a>/gs)].map((m) => m[0])
    // Tres en Proyectos y dos en Contacto (LinkedIn y GitHub).
    expect(externos).toHaveLength(5)
    for (const enlace of externos) {
      expect(enlace).toContain('rel="noopener noreferrer"')
      expect(enlace).toContain('(se abre en otra pestaña)')
    }
    // Basalto no enlaza a su código (repositorio privado) y Obaga no tiene enlaces.
    expect(cuerpo).not.toContain('github.com/serratosa-tech/basalto')
    expect(cuerpo.match(/href="https:\/\/(github|www\.linkedin)\.com[^"]*"/g)).toEqual([
      'href="https://github.com/serratosa-tech/lumbra-pilates"',
      'href="https://www.linkedin.com/in/helena-serratosa"',
      'href="https://github.com/serratosa-tech"',
    ])
    const obaga = cuerpo.slice(cuerpo.indexOf('>Obaga</h3>'))
    expect(obaga.slice(0, obaga.indexOf('</li></ul>'))).not.toContain('<a ')
  })

  it('las capturas de proyectos cargan en diferido, con tamaño y texto alternativo', () => {
    const { cuerpo } = renderizarUrl('/')
    const capturas = [...cuerpo.matchAll(/<img [^>]*src="\/img\/proyectos\/[^>]*>/g)].map((m) => m[0])
    expect(capturas).toHaveLength(4)
    for (const img of capturas) {
      expect(img).toContain('loading="lazy"')
      expect(img).toMatch(/width="\d+"/)
      expect(img).toMatch(/height="\d+"/)
      expect(img).toMatch(/alt="[^"]{20,}"/)
    }
  })

  it('una ruta desconocida devuelve la 404', () => {
    const pagina = renderizarUrl('/no-existe')
    expect(pagina.estado).toBe(404)
    expect(pagina.cuerpo).toContain('Volver a la portada')
    expect(pagina.cuerpo).toMatch(/<img [^>]*src="\/img\/pollito-saludando-320\.webp"[^>]*alt=""/)
  })

  it('no usa almacenamiento del navegador en el código fuente', () => {
    // Recorre src/ en busca de APIs de almacenamiento: la web no guarda nada.
    const fuentes = import.meta.glob('../src/**/*.{ts,tsx}', { query: '?raw', import: 'default', eager: true })
    for (const [archivo, codigo] of Object.entries(fuentes)) {
      expect(String(codigo), archivo).not.toMatch(/localStorage|sessionStorage|indexedDB|document\.cookie/)
    }
  })
})
