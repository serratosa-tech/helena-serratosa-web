/**
 * Renderiza las páginas en memoria (sin build) con el mismo módulo que usa el prerender.
 */
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { describe, expect, it } from 'vitest'
import { archivosSeo, paginasEstaticas, renderizarUrl } from '../src/renderizar.tsx'
import { SITIO_URL } from '../src/sitio.ts'
import { es } from '../src/contenido/es.ts'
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

    it('enlaza el favicon y precarga la Poppins 500 (y la 400 solo en las legales)', () => {
      expect(pagina.cabeza).toContain('href="/favicon.svg"')
      expect(pagina.cabeza).toContain('href="/favicon.ico"')
      expect(pagina.cabeza).toContain('href="/apple-touch-icon.png"')
      const precargas = [...pagina.cabeza.matchAll(/<link rel="preload" href="\/fonts\/([^"]+)"/g)].map((m) => m[1])
      const legal = ['aviso-legal.html', 'privacidad.html', 'cookies.html'].includes(archivo)
      expect(precargas).toEqual(
        legal ? ['poppins-500-latin.woff2', 'poppins-400-latin.woff2'] : ['poppins-500-latin.woff2'],
      )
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

  it('Proyectos ya no lleva la etiqueta de proyecto propio', () => {
    expect(renderizarUrl('/').cuerpo).not.toContain('Proyecto propio')
  })

  describe('SEO', () => {
    const portada = renderizarUrl('/').cabeza
    const meta = (cabeza: string, propiedad: string) =>
      cabeza.match(new RegExp(`<meta property="${propiedad}" content="([^"]*)"`))?.[1]

    it('canónica y Open Graph en las cuatro rutas, nada de eso en la 404', () => {
      const esperadas: [string, string][] = [
        ['/', `${SITIO_URL}/`],
        ['/aviso-legal', `${SITIO_URL}/aviso-legal`],
        ['/privacidad', `${SITIO_URL}/privacidad`],
        ['/cookies', `${SITIO_URL}/cookies`],
      ]
      for (const [url, canonica] of esperadas) {
        const { cabeza } = renderizarUrl(url)
        expect(cabeza).toContain(`<link rel="canonical" href="${canonica}" />`)
        expect(meta(cabeza, 'og:url')).toBe(canonica)
        expect(meta(cabeza, 'og:image')).toBe(`${SITIO_URL}/img/compartir.png`)
        expect(meta(cabeza, 'og:image:width')).toBe('1200')
        expect(meta(cabeza, 'og:image:height')).toBe('630')
        expect(meta(cabeza, 'og:image:alt')).toBeTruthy()
        expect(meta(cabeza, 'og:locale')).toBe('es_ES')
        expect(cabeza).toContain('<meta name="twitter:card" content="summary_large_image" />')
        expect(cabeza).toContain('<link rel="manifest" href="/manifest.webmanifest" />')
      }
      const noEncontrada = renderizarUrl('/no-existe').cabeza
      expect(noEncontrada).not.toContain('rel="canonical"')
      expect(noEncontrada).not.toContain('og:')
    })

    it('title y description de la portada', () => {
      expect(portada).toContain('<title>Helena Serratosa · Apps web a medida para pymes</title>')
      expect(portada).toContain(
        'content="Desarrolladora full stack en remoto: sistemas de reservas, paneles de gestión y webs rápidas para pymes, con React, TypeScript y Supabase."',
      )
    })

    it('JSON-LD solo en la portada, válido y con Person y WebSite', () => {
      for (const url of ['/aviso-legal', '/privacidad', '/cookies', '/no-existe']) {
        expect(renderizarUrl(url).cabeza).not.toContain('<script')
      }
      const bloques = [...portada.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)]
      expect(bloques).toHaveLength(1)
      const datos = JSON.parse(bloques[0]?.[1] ?? '')
      const persona = datos['@graph'].find((n: { '@type': string }) => n['@type'] === 'Person')
      const web = datos['@graph'].find((n: { '@type': string }) => n['@type'] === 'WebSite')
      expect(persona).toMatchObject({
        name: 'Helena Serratosa',
        jobTitle: 'Desarrolladora full stack',
        url: `${SITIO_URL}/`,
        image: `${SITIO_URL}/img/helena-800.webp`,
        sameAs: es.contacto.enlaces.map((e) => e.url),
        address: { '@type': 'PostalAddress', addressLocality: 'Olot', addressRegion: 'Girona', addressCountry: 'ES' },
        knowsLanguage: ['es', 'ca'],
      })
      expect(web).toMatchObject({ url: `${SITIO_URL}/`, author: { '@id': persona['@id'] } })
    })

    it('robots.txt, sitemap.xml (solo la portada) y manifest', () => {
      const archivos: Record<string, string> = {}
      for (const a of archivosSeo()) archivos[a.archivo] = a.contenido
      const leer = (nombre: string) => archivos[nombre] ?? ''
      expect(leer('robots.txt')).toBe(`User-agent: *\nAllow: /\n\nSitemap: ${SITIO_URL}/sitemap.xml\n`)
      expect([...leer('sitemap.xml').matchAll(/<loc>([^<]*)<\/loc>/g)].map((m) => m[1])).toEqual([`${SITIO_URL}/`])
      const manifest = JSON.parse(leer('manifest.webmanifest'))
      expect(manifest).toMatchObject({ theme_color: '#16203A', background_color: '#FAF6F0', lang: 'es' })
      expect(manifest.icons).toEqual([{ src: '/icon-512.png', sizes: '512x512', type: 'image/png' }])
    })
  })

  describe('páginas legales', () => {
    it('cada una tiene su fecha, varios H2, el correo y ningún texto pendiente', () => {
      for (const url of ['/aviso-legal', '/privacidad', '/cookies']) {
        const { cuerpo } = renderizarUrl(url)
        expect(cuerpo).toContain('Última actualización: diciembre de 2026')
        expect((cuerpo.match(/<h2[\s>]/g) ?? []).length).toBeGreaterThanOrEqual(4)
        expect(cuerpo).not.toContain('pendiente')
        expect(cuerpo).toContain(`href="mailto:${es.contacto.correo}"`)
      }
    })

    it('el aviso legal y la privacidad muestran los datos de la titular en una lista de datos', () => {
      for (const url of ['/aviso-legal', '/privacidad']) {
        const { cuerpo } = renderizarUrl(url)
        expect(cuerpo).toContain('<dl')
        for (const etiqueta of ['NIF', 'Domicilio', 'Correo', 'Actividad']) expect(cuerpo).toContain(`>${etiqueta}</dt>`)
      }
    })

    it('la privacidad enlaza a la AEPD en otra pestaña y lo anuncia', () => {
      const { cuerpo } = renderizarUrl('/privacidad')
      expect(cuerpo).toMatch(
        /<a href="https:\/\/www\.aepd\.es" target="_blank" rel="noopener noreferrer"[^>]*>www\.aepd\.es<span class="sr-only"> \(se abre en otra pestaña\)<\/span><\/a>/,
      )
      for (const p of ['Cloudflare', 'Google', 'Acceso', 'Rectificación', 'Supresión', 'Oposición', 'Limitación', 'Portabilidad']) {
        expect(cuerpo).toContain(p)
      }
    })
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
