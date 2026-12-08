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
}

/**
 * Botón principal (es un enlace): azul marino con texto crema, radio de 14 px y 44 px de alto
 * como mínimo. Al pasar el ratón o enfocarlo se rellena de coñac (crema sobre coñac: 5,1:1).
 */
export function Boton({ href, children, flecha = false, tamano = 'normal' }: Props) {
  const relleno = tamano === 'compacto' ? 'px-3.5 py-2 text-[0.9375rem]' : 'px-5 py-3'
  return (
    <a
      href={href}
      className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-boton bg-azul-marino ${relleno} text-center font-medium text-crema shadow-suave transition-[background-color,box-shadow] duration-150 hover:bg-conac hover:shadow-elevada focus-visible:bg-conac focus-visible:shadow-elevada`}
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
