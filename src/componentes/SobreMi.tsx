import type { Contenido } from '../contenido/tipos.ts'

const base = '/img/helena'
const conjunto = (formato: string) => `${base}-400.${formato} 400w, ${base}-800.${formato} 800w`
/** Ancho real en CSS: como máximo 320 px hasta lg y unos 430 px (5/12 de la rejilla) desde lg. */
const SIZES = '(min-width: 64rem) 430px, 320px'

/**
 * Presentación: retrato a la izquierda desde lg (arriba en móvil), dos párrafos y una línea
 * discreta con los datos separados por puntos (`lista-puntos`: ninguna línea empieza con un punto).
 */
export function SobreMi({ textos }: { textos: Contenido['sobreMi'] }) {
  const [primero, ...resto] = textos.parrafos
  return (
    <div className="mt-8 grid grid-cols-1 gap-8 lg:mt-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:items-center lg:gap-16">
      <picture className="block w-full max-w-[320px] lg:max-w-none">
        <source type="image/avif" srcSet={conjunto('avif')} sizes={SIZES} />
        <source type="image/webp" srcSet={conjunto('webp')} sizes={SIZES} />
        <img
          src={`${base}-400.webp`}
          width={400}
          height={400}
          alt={textos.altFoto}
          loading="lazy"
          decoding="async"
          className="block h-auto w-full rounded-tarjeta bg-crema-2"
        />
      </picture>
      <div className="max-w-[40rem]">
        <p className="text-entradilla">{primero}</p>
        {resto.map((parrafo) => (
          <p key={parrafo} className="mt-4">
            {parrafo}
          </p>
        ))}
        <div className="mt-6 overflow-x-clip">
          <ul className="lista-puntos text-[0.9375rem] font-medium text-conac">
            {textos.datos.map((dato) => (
              <li key={dato}>{dato}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
