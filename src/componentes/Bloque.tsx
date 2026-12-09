import type { ReactNode } from 'react'

export type TonoBloque = 'crema' | 'crema-2' | 'azul-marino'

interface Props {
  id: string
  /** id del título que da nombre a la sección. */
  etiquetadoPor: string
  tono: TonoBloque
  /**
   * `false`: bloque a sangre, con el fondo de lado a lado.
   * `true`: «tarjeta gigante» centrada, con margen alrededor, ancho máximo y esquinas muy
   * redondeadas, sobre crema.
   */
  tarjeta?: boolean
  children: ReactNode
}

/** El tono oscuro marca `bloque-oscuro`: dentro, el acento pasa a ser el coñac claro. */
const FONDO: Record<TonoBloque, string> = {
  crema: 'bg-crema',
  'crema-2': 'bg-crema-2',
  'azul-marino': 'bloque-oscuro bg-azul-marino text-crema',
}

/**
 * Bloque de sección de la página de inicio. Las secciones se alternan como bloques a sangre y
 * tarjetas gigantes (ver «Dirección visual» en CLAUDE.md). El contenido aparece suavemente al
 * hacer scroll (`aparece`), sin estar nunca oculto.
 *
 * Ritmo vertical: los bloques van en una columna con separación constante (24 px; 40 px desde lg,
 * la pone la página). Un bloque con fondo propio lleva 40 px de relleno (64 px desde lg). Un
 * bloque a sangre en crema no tiene borde visible, así que su relleno es ese menos la separación
 * (16 px; 24 px desde lg): el texto queda a la misma distancia del bloque vecino en los dos casos.
 */
export function Bloque({ id, etiquetadoPor, tono, tarjeta = false, children }: Props) {
  const conFondoPropio = tarjeta || tono !== 'crema'
  const relleno = conFondoPropio ? 'py-10 lg:py-16' : 'py-4 lg:py-6'
  // En tarjeta, el relleno lateral del móvil va en px: con la letra al 200 % no se come la columna.
  const contenido = (
    <div className={`aparece contenedor ${relleno} ${tarjeta ? 'max-sm:px-[16px]' : ''}`}>{children}</div>
  )
  if (!tarjeta) {
    return (
      <section id={id} aria-labelledby={etiquetadoPor} className={`${FONDO[tono]} lg:scroll-mt-20`}>
        {contenido}
      </section>
    )
  }
  return (
    // Márgenes y radios en px: no crecen con la letra al 200 %. La tarjeta se centra y no pasa
    // de 90 rem, para que en pantallas anchas no se estire de borde a borde.
    <section id={id} aria-labelledby={etiquetadoPor} className="px-2 sm:px-4 lg:scroll-mt-20 lg:px-6">
      <div className={`mx-auto max-w-[90rem] ${FONDO[tono]} rounded-bloque lg:rounded-bloque-grande`}>
        {contenido}
      </div>
    </section>
  )
}
