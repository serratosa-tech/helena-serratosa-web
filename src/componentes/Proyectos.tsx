import { ArrowUpRight, CodeXml, type LucideIcon } from 'lucide-react'
import type { Contenido, Proyecto } from '../contenido/tipos.ts'

type TextosProyectos = Contenido['proyectos']

const base = (id: string, tipo: 'escritorio' | 'movil') => `/img/proyectos/${id}-${tipo}`
const conjunto = (ruta: string, anchos: [number, number], formato: string) =>
  `${ruta}-${anchos[0]}.${formato} ${anchos[0]}w, ${ruta}-${anchos[1]}.${formato} ${anchos[1]}w`

/**
 * Anchos reales en CSS (px) de cada captura dentro del escenario: el escenario mide unos 290 px
 * en móvil, unos 370 px desde md (7/12 de la tarjeta) y unos 510 px desde lg (media rejilla).
 * La de escritorio ocupa el 80 % y la de móvil el 24 %.
 */
const CAPTURAS = {
  escritorio: {
    anchos: [720, 1440] as [number, number],
    alto: 450,
    sizes: '(min-width: 64rem) 410px, (min-width: 48rem) 300px, 80vw',
    clase: 'left-[5%] top-[7%] w-[80%] motion-safe:-rotate-2 rounded-[10px]',
  },
  movil: {
    anchos: [195, 390] as [number, number],
    alto: 422,
    sizes: '(min-width: 64rem) 125px, (min-width: 48rem) 90px, 20vw',
    clase: 'right-[5%] bottom-[5%] w-[24%] motion-safe:rotate-3 rounded-[12px]',
  },
}

/**
 * Escenario con las dos capturas superpuestas y ligeramente giradas. Al pasar el ratón por la
 * tarjeta o enfocar uno de sus enlaces se enderezan. Con movimiento reducido no hay giro.
 * `overflow: clip` evita que las esquinas giradas provoquen scroll horizontal.
 */
function Capturas({ proyecto }: { proyecto: Proyecto & { capturas: NonNullable<Proyecto['capturas']> } }) {
  return (
    <div className="relative aspect-[16/11] overflow-clip rounded-[16px] bg-crema-2 md:col-span-7 lg:col-span-full">
      {(['escritorio', 'movil'] as const).map((tipo) => {
        const c = CAPTURAS[tipo]
        const ruta = base(proyecto.id, tipo)
        return (
          <picture
            key={tipo}
            className={`absolute block overflow-clip shadow-elevada ring-1 ring-azul-marino/10 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:rotate-0 motion-safe:group-focus-within:rotate-0 ${c.clase}`}
          >
            <source type="image/avif" srcSet={conjunto(ruta, c.anchos, 'avif')} sizes={c.sizes} />
            <source type="image/webp" srcSet={conjunto(ruta, c.anchos, 'webp')} sizes={c.sizes} />
            <img
              src={`${ruta}-${c.anchos[0]}.webp`}
              width={c.anchos[0]}
              height={c.alto}
              alt={proyecto.capturas[tipo]}
              loading="lazy"
              decoding="async"
              className="block h-auto w-full"
            />
          </picture>
        )
      })}
    </div>
  )
}

/**
 * Proyecto sin capturas (en desarrollo): panel azul marino con el nombre como un logotipo de texto
 * (Poppins 500, en crema) y el lema debajo en coñac claro, centrados. El nombre lleva `aria-hidden`
 * porque repite el H3; el lema sí se lee (con su idioma). Sin `overflow` recortado: si el texto no
 * cabe en la proporción (letra al 200 %), el panel crece en vez de cortarlo.
 */
function PanelNombre({ nombre, lema }: { nombre: string; lema?: Proyecto['lema'] }) {
  return (
    // `@container`: el nombre y el lema crecen con el ancho del panel (cqi). El nombre llega como
    // máximo a 64 px (con un panel de unos 580 px); los mínimos en rem crecen con la letra del navegador.
    <div className="bloque-oscuro @container flex aspect-[16/11] flex-col items-center justify-center rounded-[16px] bg-azul-marino p-6 text-center md:col-span-7 lg:aspect-[2/1]">
      <span aria-hidden="true" className="text-[clamp(1.75rem,11cqi,64px)] leading-tight font-medium tracking-[-0.02em] text-crema">
        {nombre}
      </span>
      {lema && (
        <p lang={lema.idioma} className="mt-[0.4em] text-[clamp(0.9375rem,3cqi,1.375rem)] text-conac-claro">
          {lema.texto}
        </p>
      )}
    </div>
  )
}

function Enlace({ href, texto, Icono, proyecto, textos }: {
  href: string
  texto: string
  Icono: LucideIcon
  proyecto: string
  textos: TextosProyectos
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="enlace-subrayado inline-flex min-h-11 items-center gap-1.5 font-medium"
    >
      <Icono aria-hidden="true" strokeWidth={1.5} className="size-[1.15em] shrink-0 text-(--acento)" />
      {texto}
      <span className="sr-only">
        {' '}
        {textos.de} {proyecto} {textos.nuevaPestana}
      </span>
    </a>
  )
}

function TarjetaProyecto({ proyecto, textos }: { proyecto: Proyecto; textos: TextosProyectos }) {
  const { capturas } = proyecto
  const interactiva = Boolean(proyecto.web || proyecto.codigo)
  // Las tarjetas con enlaces se elevan al pasar el ratón o al enfocar un enlace (el foco se ve
  // igual que el hover). Con movimiento reducido, solo cambia la sombra.
  const elevacion = interactiva
    ? 'group hover:shadow-elevada focus-within:shadow-elevada motion-safe:transition-[translate,box-shadow] motion-safe:duration-200 motion-safe:hover:-translate-y-1 motion-safe:focus-within:-translate-y-1'
    : ''
  return (
    <li
      className={`grid grid-cols-1 content-start gap-5 rounded-tarjeta bg-crema p-[12px] shadow-suave md:col-span-6 md:grid-cols-12 md:items-center md:gap-8 ${capturas ? 'lg:col-span-3 lg:grid-cols-1 lg:grid-rows-[auto_1fr] lg:items-stretch lg:gap-5' : ''} ${elevacion}`}
    >
      {capturas ? <Capturas proyecto={{ ...proyecto, capturas }} /> : <PanelNombre nombre={proyecto.nombre} lema={proyecto.lema} />}
      <div
        className={`flex flex-col px-[8px] pb-[8px] md:col-span-5 md:p-0 md:pr-4 ${capturas ? 'lg:col-span-full lg:px-[12px] lg:pb-[12px]' : ''}`}
      >
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          <p className="text-sm font-medium text-conac">{textos.etiquetaPropio}</p>
          {proyecto.enDesarrollo && (
            <p className="rounded-full border border-conac px-2.5 py-0.5 text-sm font-medium text-conac">
              {textos.enDesarrollo}
            </p>
          )}
        </div>
        <h3 className="mt-2 text-h3 font-medium">{proyecto.nombre}</h3>
        {proyecto.subtitulo && <p className="text-[0.9375rem]">{proyecto.subtitulo}</p>}
        <p className="mt-3">{proyecto.descripcion}</p>
        <ul aria-label={textos.etiquetaTecnologias} className="mt-4 flex flex-wrap gap-2">
          {proyecto.tecnologias.map((t) => (
            <li key={t} className="rounded-full bg-crema-2 px-3 py-1 text-sm">
              {t}
            </li>
          ))}
        </ul>
        {/* `mt-auto`: desde lg, las tarjetas de una misma fila miden lo mismo y los enlaces quedan
            alineados al final aunque las etiquetas ocupen distinto. */}
        {interactiva && (
          <p className="mt-auto flex flex-wrap gap-x-6 pt-3">
            {proyecto.web && (
              <Enlace href={proyecto.web} texto={textos.verWeb} Icono={ArrowUpRight} proyecto={proyecto.nombre} textos={textos} />
            )}
            {proyecto.codigo && (
              <Enlace href={proyecto.codigo} texto={textos.codigo} Icono={CodeXml} proyecto={proyecto.nombre} textos={textos} />
            )}
          </p>
        )}
      </div>
    </li>
  )
}

/**
 * Proyectos en rejilla bento: uno por fila hasta lg (capturas 7/12 y texto 5/12 desde md); desde
 * lg, los que tienen capturas van de dos en dos (capturas arriba) y el que está en desarrollo, a lo
 * ancho y en horizontal.
 */
export function Proyectos({ textos }: { textos: TextosProyectos }) {
  return (
    <ul className="bento mt-8 lg:mt-10">
      {textos.lista.map((proyecto) => (
        <TarjetaProyecto key={proyecto.id} proyecto={proyecto} textos={textos} />
      ))}
    </ul>
  )
}
