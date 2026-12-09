import type { ReactNode } from 'react'
import type { IdSeccion } from '../contenido/tipos.ts'
import { Bloque, type TonoBloque } from './Bloque.tsx'

interface Props {
  id: IdSeccion
  titulo: string
  /** Frase opcional bajo el H2. */
  entradilla?: string
  children?: ReactNode
}

/** Reparto de bloques: se alternan claros y oscuros, a sangre y en tarjeta gigante. */
const REPARTO: Record<IdSeccion, { tono: TonoBloque; tarjeta: boolean }> = {
  servicios: { tono: 'crema', tarjeta: false },
  proyectos: { tono: 'crema-2', tarjeta: true },
  'como-trabajo': { tono: 'azul-marino', tarjeta: true },
  'sobre-mi': { tono: 'crema', tarjeta: false },
  // En tarjeta sobre crema para que no se funda con el pie, que también es azul marino.
  contacto: { tono: 'azul-marino', tarjeta: true },
}

/** Sección de la página de inicio con su H2. El id es el destino de las anclas de la cabecera. */
export function Seccion({ id, titulo, entradilla, children }: Props) {
  return (
    <Bloque id={id} etiquetadoPor={`titulo-${id}`} {...REPARTO[id]}>
      <h2 id={`titulo-${id}`} className="text-h2 font-medium">
        {titulo}
      </h2>
      {entradilla && <p className="mt-2 max-w-[40rem] text-entradilla">{entradilla}</p>}
      {children}
    </Bloque>
  )
}
