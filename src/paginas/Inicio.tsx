import { Boton } from '../componentes/Boton.tsx'
import { Pollito } from '../componentes/Pollito.tsx'
import { Seccion } from '../componentes/Seccion.tsx'
import { Trazo } from '../componentes/Trazo.tsx'
import type { Contenido, IdSeccion } from '../contenido/tipos.ts'

/** Secciones que se completan en las fases siguientes (de momento, solo su H2). */
const ESQUELETO: IdSeccion[] = ['servicios', 'proyectos', 'como-trabajo', 'sobre-mi', 'contacto']

export function Inicio({ contenido }: { contenido: Contenido }) {
  const { portada, secciones } = contenido
  return (
    <>
      <section id="inicio" aria-labelledby="titulo-portada" className="bg-crema-2 lg:scroll-mt-20">
        {/* `@container`: la flecha del botón solo aparece si la columna mide 17 rem o más. */}
        <div className="contenedor @container grid grid-cols-1 gap-y-5 py-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-10 sm:gap-y-8 sm:py-14 sm:bajo:gap-y-4 sm:bajo:py-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,30%)] lg:py-20">
          <div className="sm:self-end">
            <p className="text-[0.9375rem] font-medium text-conac">{portada.antetitulo}</p>
            <h1 id="titulo-portada" className="mt-2 pb-[0.3em] text-h1 font-medium bajo:text-[2.75rem]">
              {portada.titulo.antes} <Trazo>{portada.titulo.destacado}</Trazo>
            </h1>
            {/* El recorte esconde el punto del servicio que abre cada línea (ver `lista-puntos`). */}
            <div className="mt-3 overflow-x-clip">
              <ul className="lista-puntos text-entradilla">
                {portada.servicios.map((servicio) => (
                  <li key={servicio}>{servicio}</li>
                ))}
              </ul>
            </div>
          </div>
          {/* Móvil: botón y pollito en la misma fila, centrados en vertical; si no caben (letra al
              200 %), el pollito baja. Desde sm la fila se disuelve y el pollito va a la derecha. */}
          <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-3 sm:contents">
            <div className="sm:self-start">
              <Boton href="#contacto" flecha>
                {portada.boton}
              </Boton>
            </div>
            <Pollito />
          </div>
        </div>
      </section>
      {/* La franja inferior separa la tarjeta de Contacto del pie, que también es azul marino. */}
      <div className="pb-1 sm:pb-2 lg:pb-3">
        {ESQUELETO.map((id) => (
          <Seccion key={id} id={id} titulo={secciones[id].titulo} />
        ))}
      </div>
    </>
  )
}
