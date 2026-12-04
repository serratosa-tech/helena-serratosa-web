import type { Contenido } from '../contenido/tipos.ts'
import { enlacesLegales } from '../rutas.ts'
import { Logotipo } from './Logotipo.tsx'

/** Pie sobre azul marino: aquí el acento es el coñac claro. */
export function Pie({ contenido, anio }: { contenido: Contenido; anio: number }) {
  const { pie, nombre, legales } = contenido
  return (
    <footer className="bloque-oscuro bg-azul-marino text-crema">
      <div className="contenedor flex flex-col gap-6 py-12 md:flex-row md:items-end md:justify-between">
        <div>
          <p>
            <Logotipo nombre={nombre} fondo="oscuro" />
          </p>
          <p className="mt-2">{pie.ubicacion}</p>
        </div>
        <div className="flex flex-col gap-2 md:items-end">
          <nav aria-label={pie.etiquetaLegal}>
            <ul className="flex flex-wrap gap-x-6">
              {enlacesLegales.map((enlace) => (
                <li key={enlace.url}>
                  <a href={enlace.url} className="enlace-subrayado inline-flex min-h-11 items-center">
                    {legales[enlace.pagina].enlace}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p>{pie.derechos(anio)}</p>
        </div>
      </div>
    </footer>
  )
}
