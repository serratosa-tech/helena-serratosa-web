import type { ReactNode } from 'react'
import type { IdSeccion } from '../contenido/tipos.ts'

interface Props {
  id: IdSeccion
  titulo: string
  children?: ReactNode
}

/** Sección de la página de inicio con su H2. El id es el destino de las anclas de la cabecera. */
export function Seccion({ id, titulo, children }: Props) {
  return (
    <section id={id} aria-labelledby={`titulo-${id}`} className="border-t border-crema-2 lg:scroll-mt-20">
      <div className="contenedor py-16 lg:py-24">
        <h2 id={`titulo-${id}`} className="text-h2 font-medium">
          {titulo}
        </h2>
        {children}
      </div>
    </section>
  )
}
