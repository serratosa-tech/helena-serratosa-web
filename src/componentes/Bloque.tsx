import type { ReactNode } from 'react'

export type TonoBloque = 'crema' | 'crema-2' | 'azul-marino'

interface Props {
  id: string
  /** id del título que da nombre a la sección. */
  etiquetadoPor: string
  tono: TonoBloque
  /**
   * `false`: bloque a sangre, con el fondo de lado a lado.
   * `true`: «tarjeta gigante» con margen alrededor y esquinas muy redondeadas, sobre crema.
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
 */
export function Bloque({ id, etiquetadoPor, tono, tarjeta = false, children }: Props) {
  // En tarjeta, el relleno lateral del móvil va en px: con la letra al 200 % no se come la columna.
  const contenido = (
    <div className={`aparece contenedor py-16 lg:py-24 ${tarjeta ? 'max-sm:px-[16px]' : ''}`}>{children}</div>
  )
  if (!tarjeta) {
    return (
      <section id={id} aria-labelledby={etiquetadoPor} className={`${FONDO[tono]} lg:scroll-mt-20`}>
        {contenido}
      </section>
    )
  }
  return (
    // Márgenes y radios en px: no crecen con la letra al 200 %.
    <section id={id} aria-labelledby={etiquetadoPor} className="px-2 py-1 sm:px-4 sm:py-2 lg:scroll-mt-20 lg:px-6 lg:py-3">
      <div className={`${FONDO[tono]} rounded-bloque lg:rounded-bloque-grande`}>{contenido}</div>
    </section>
  )
}
