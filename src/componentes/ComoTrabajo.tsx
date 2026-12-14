import type { Contenido } from '../contenido/tipos.ts'
import { Boton } from './Boton.tsx'

/**
 * Proceso en cuatro pasos dentro de la tarjeta azul marino: una columna en móvil y 2×2 desde md.
 * Cada paso lleva su cifra de contorno (`numero-contorno`, en `--acento`: coñac claro sobre azul
 * marino), decorativa porque la lista ya está numerada. Cierra con el botón claro a Contacto.
 */
export function ComoTrabajo({ textos }: { textos: Contenido['comoTrabajo'] }) {
  return (
    <>
      <ol className="mt-8 grid grid-cols-1 gap-y-8 md:grid-cols-2 md:gap-x-10 md:gap-y-10 lg:mt-12 lg:gap-x-16 lg:gap-y-12">
        {textos.pasos.map((paso, i) => (
          <li key={paso.titulo}>
            <span aria-hidden="true" className="numero-contorno block">
              {String(i + 1).padStart(2, '0')}
            </span>
            <h3 className="mt-3 text-h3 font-medium">{paso.titulo}</h3>
            <p className="mt-2 max-w-[34rem]">{paso.texto}</p>
          </li>
        ))}
      </ol>
      {/* `@container`: la flecha solo aparece si el botón tiene sitio (ver Boton). */}
      <div className="@container mt-10 lg:mt-14">
        <Boton href="#contacto" variante="claro" flecha>
          {textos.boton}
        </Boton>
      </div>
    </>
  )
}
