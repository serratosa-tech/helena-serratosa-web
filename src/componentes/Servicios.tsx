import { CalendarCheck, Gauge, LayoutDashboard, type LucideIcon } from 'lucide-react'
import type { IconoServicio, Servicio } from '../contenido/tipos.ts'

const ICONOS: Record<IconoServicio, LucideIcon> = {
  reservas: CalendarCheck,
  paneles: LayoutDashboard,
  webs: Gauge,
}

/**
 * Servicios en rejilla bento (1 columna en móvil y 6 desde md). El primero es la tarjeta grande
 * en azul marino (`bloque-oscuro`: su acento pasa a coñac claro):
 * - móvil: las tres apiladas;
 * - md: la grande a lo ancho, con el icono a la izquierda, y las otras dos a medias debajo;
 * - lg: la grande ocupa 4 columnas y 2 filas, y las otras dos se apilan a su derecha.
 * Relleno lateral en px en móvil: con la letra al 200 % no se come la columna.
 */
export function Servicios({ servicios }: { servicios: Servicio[] }) {
  return (
    <ul className="bento mt-8 lg:mt-10">
      {servicios.map((servicio, i) => {
        const Icono = ICONOS[servicio.icono]
        const grande = i === 0
        return (
          <li
            key={servicio.icono}
            className={
              grande
                ? 'bloque-oscuro flex flex-col gap-5 rounded-tarjeta bg-azul-marino p-[20px] text-crema sm:p-8 md:col-span-6 md:flex-row md:items-center md:gap-8 lg:col-span-4 lg:row-span-2 lg:flex-col lg:items-start lg:justify-between lg:gap-12 lg:p-10'
                : 'flex flex-col gap-4 rounded-tarjeta bg-crema-2 p-[20px] sm:p-6 md:col-span-3 lg:col-span-2 lg:p-8'
            }
          >
            <Icono
              aria-hidden="true"
              strokeWidth={1.5}
              className={`shrink-0 text-(--acento) ${grande ? 'size-12 lg:size-14' : 'size-10'}`}
            />
            <div>
              <h3
                className={`hyphens-auto font-medium ${grande ? 'text-h3-grande lg:max-w-[14ch]' : 'text-h3'}`}
              >
                {servicio.titulo}
              </h3>
              <p className={`mt-2 ${grande ? 'max-w-[36rem] text-entradilla lg:mt-4' : ''}`}>{servicio.texto}</p>
            </div>
          </li>
        )
      })}
    </ul>
  )
}
