import { expect } from 'vitest'

/** Comprobaciones comunes a cualquier página: idioma, un único H1, title y meta description. */
export function comprobarPagina(html: string): void {
  expect(html).toMatch(/<html lang="es">/)
  expect(html.match(/<h1[\s>]/g) ?? []).toHaveLength(1)

  const titulo = html.match(/<title>([^<]*)<\/title>/)?.[1] ?? ''
  expect(titulo.trim()).not.toBe('')

  const descripcion = html.match(/<meta name="description" content="([^"]*)"/)?.[1] ?? ''
  expect(descripcion.trim()).not.toBe('')
}
