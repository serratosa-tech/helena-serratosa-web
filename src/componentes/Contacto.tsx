import type { Contenido } from '../contenido/tipos.ts'
import { Boton } from './Boton.tsx'
import { EnlaceExterno } from './EnlaceExterno.tsx'
import { PollitoSaludando } from './PollitoSaludando.tsx'

/**
 * Contacto dentro de la tarjeta azul marino: correo grande (mailto), LinkedIn y GitHub, y el botón
 * claro para descargar el CV. El pollito saludando va en su medallón:
 * - móvil: a la derecha de los enlaces, centrado con ellos; si no caben (letra al 200 %), baja;
 * - desde md: columna propia a la derecha, a la altura de todo el bloque (la fila se disuelve con
 *   `md:contents` y cada pieza se coloca en la rejilla).
 */
export function Contacto({ textos, comun }: { textos: Contenido['contacto']; comun: Contenido['comun'] }) {
  const [usuario, dominio] = textos.correo.split('@')
  return (
    <div className="mt-8 grid grid-cols-1 items-center gap-y-6 md:grid-cols-[minmax(0,1fr)_auto] md:gap-x-12 lg:mt-10 lg:gap-x-16">
      {/* `<wbr>` tras la arroba: si no cabe (letra al 200 %), se parte ahí y no letra a letra. */}
      <p className="text-[clamp(1.125rem,0.6rem+2.6vw,2.75rem)] leading-tight font-medium [overflow-wrap:anywhere] md:col-start-1 md:row-start-1">
        <a href={`mailto:${textos.correo}`} className="enlace-subrayado">
          {usuario}@<wbr />
          {dominio}
        </a>
      </p>
      <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 md:contents">
        <ul className="flex flex-col md:col-start-1 md:row-start-2md:flex-row md:flex-wrap md:gap-x-8">
          {textos.enlaces.map((enlace) => (
            <li key={enlace.url}>
              <EnlaceExterno href={enlace.url} texto={enlace.texto} aviso={comun.nuevaPestana} />
            </li>
          ))}
        </ul>
        <PollitoSaludando donde="contacto" className="md:col-start-2 md:row-span-3 md:row-start-1" />
      </div>
      <div className="md:col-start-1 md:row-start-3">
        <Boton href={textos.cv.url} variante="claro" descargar>
          {textos.cv.texto}
        </Boton>
      </div>
    </div>
  )
}
