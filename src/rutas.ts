/**
 * Rutas de la web. Cada una se prerenderiza en `dist/<archivo>`; Cloudflare Pages sirve
 * `aviso-legal.html` en `/aviso-legal` (sin `.html` ni barra final) y `404.html` para
 * cualquier dirección que no exista.
 */

export type IdPagina = 'inicio' | 'avisoLegal' | 'privacidad' | 'cookies' | 'noEncontrada'

export interface Ruta {
  url: string
  archivo: string
  pagina: IdPagina
}

export const rutas: Ruta[] = [
  { url: '/', archivo: 'index.html', pagina: 'inicio' },
  { url: '/aviso-legal', archivo: 'aviso-legal.html', pagina: 'avisoLegal' },
  { url: '/privacidad', archivo: 'privacidad.html', pagina: 'privacidad' },
  { url: '/cookies', archivo: 'cookies.html', pagina: 'cookies' },
]

export const paginaNoEncontrada = { archivo: '404.html', pagina: 'noEncontrada' } as const

/** Enlaces del pie a las páginas legales, en orden. */
export const enlacesLegales = [
  { url: '/aviso-legal', pagina: 'avisoLegal' },
  { url: '/privacidad', pagina: 'privacidad' },
  { url: '/cookies', pagina: 'cookies' },
] as const

/** Ruta de inicio de cada ancla. Desde otras páginas se enlaza como `/#id`. */
export const ancla = (id: string) => `/#${id}`
