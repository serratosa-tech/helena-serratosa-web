import { Boton } from '../componentes/Boton.tsx'
import type { Contenido } from '../contenido/tipos.ts'

/** 404 en una sola columna centrada. El pollito saludando llegará en otra fase, con su propia columna. */
export function NoEncontrada({ contenido }: { contenido: Contenido }) {
  const { noEncontrada } = contenido
  return (
    <div className="contenedor flex flex-col items-center py-20 text-center lg:py-32">
      <h1 className="max-w-2xl text-h1-pagina font-medium">{noEncontrada.titulo}</h1>
      <p className="mt-4 max-w-xl text-entradilla">{noEncontrada.texto}</p>
      <div className="mt-8">
        <Boton href="/">{noEncontrada.boton}</Boton>
      </div>
    </div>
  )
}
