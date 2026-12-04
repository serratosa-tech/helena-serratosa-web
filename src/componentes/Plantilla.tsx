import type { ReactNode } from 'react'
import type { Contenido } from '../contenido/tipos.ts'
import { Cabecera } from './Cabecera.tsx'
import { Pie } from './Pie.tsx'

interface Props {
  contenido: Contenido
  anio: number
  children: ReactNode
}

/** Estructura común de todas las páginas: salto al contenido, cabecera, contenido y pie. */
export function Plantilla({ contenido, anio, children }: Props) {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#contenido"
        className="sr-only rounded-boton bg-azul-marino px-4 py-3 font-medium text-crema focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-30"
      >
        {contenido.saltarAlContenido}
      </a>
      <Cabecera contenido={contenido} />
      <main id="contenido" tabIndex={-1} className="flex-1 focus:outline-none">
        {children}
      </main>
      <Pie contenido={contenido} anio={anio} />
    </div>
  )
}
