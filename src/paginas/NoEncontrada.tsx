import { Boton } from '../componentes/Boton.tsx'
import { PollitoSaludando } from '../componentes/PollitoSaludando.tsx'
import type { Contenido } from '../contenido/tipos.ts'

/**
 * 404: en móvil, el pollito saludando (en su medallón) centrado encima del texto; desde md, dos
 * columnas, con el texto a la izquierda y el pollito en su propia columna a la derecha.
 */
export function NoEncontrada({ contenido }: { contenido: Contenido }) {
  const { noEncontrada } = contenido
  return (
    <div className="contenedor grid grid-cols-1 items-center justify-items-center gap-8 py-14 text-center md:grid-cols-[minmax(0,1fr)_auto] md:justify-items-start md:gap-16 md:py-20 md:text-left lg:py-32">
      <PollitoSaludando donde="404" className="md:col-start-2 md:row-start-1" />
      <div className="md:col-start-1 md:row-start-1">
        <h1 className="max-w-2xl text-h1-pagina font-medium">{noEncontrada.titulo}</h1>
        <p className="mt-4 max-w-xl text-entradilla">{noEncontrada.texto}</p>
        <div className="mt-8">
          <Boton href="/">{noEncontrada.boton}</Boton>
        </div>
      </div>
    </div>
  )
}
