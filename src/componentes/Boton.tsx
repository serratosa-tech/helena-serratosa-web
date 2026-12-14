import { ArrowRight } from 'lucide-react'
import type { ReactNode } from 'react'

interface Props {
  href: string
  children: ReactNode
  /**
   * Flecha decorativa a la derecha del texto. Solo aparece si el contenedor más cercano marcado
   * con `@container` mide 17 rem o más (con la letra al 200 % en un móvil no cabe y se oculta).
   */
  flecha?: boolean
  tamano?: 'normal' | 'compacto'
  /** `oscuro` sobre fondos claros; `claro` dentro de un bloque azul marino. */
  variante?: 'oscuro' | 'claro'
  /** Añade el atributo `download` (enlace a un archivo para descargar). */
  descargar?: boolean
}

/**
 * Colores de cada variante. El hover y el foco se ven igual (más el contorno del foco).
 * - oscuro: azul marino con texto crema; se rellena de coñac (crema sobre coñac: 5,1:1).
 * - claro: crema con texto azul marino (15,0:1); se rellena de coñac claro (azul marino sobre
 *   coñac claro: 5,8:1). Frente al azul marino del bloque, crema 15,0:1 y coñac claro 5,8:1.
 */
const VARIANTES = {
  oscuro: 'bg-azul-marino text-crema hover:bg-conac focus-visible:bg-conac',
  claro: 'bg-crema text-azul-marino hover:bg-conac-claro focus-visible:bg-conac-claro',
}

/** Botón principal (es un enlace): radio de 14 px y 44 px de alto como mínimo. */
export function Boton({ href, children, flecha = false, tamano = 'normal', variante = 'oscuro', descargar = false }: Props) {
  const relleno = tamano === 'compacto' ? 'px-3.5 py-2 text-[0.9375rem]' : 'px-5 py-3'
  return (
    <a
      href={href}
      download={descargar || undefined}
      className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-boton ${VARIANTES[variante]} ${relleno} text-center font-medium shadow-suave transition-[background-color,box-shadow] duration-150 hover:shadow-elevada focus-visible:shadow-elevada`}
    >
      {children}
      {flecha && (
        <ArrowRight
          aria-hidden="true"
          strokeWidth={1.5}
          className="hidden size-[1.15em] shrink-0 transition-transform duration-150 group-hover:translate-x-1 group-focus-visible:translate-x-1 @min-[17rem]:block"
        />
      )}
    </a>
  )
}
