import { Boton } from '../componentes/Boton.tsx'
import { ComoTrabajo } from '../componentes/ComoTrabajo.tsx'
import { Contacto } from '../componentes/Contacto.tsx'
import { Pollito } from '../componentes/Pollito.tsx'
import type { ReactNode } from 'react'
import { Proyectos } from '../componentes/Proyectos.tsx'
import { Seccion } from '../componentes/Seccion.tsx'
import { Servicios } from '../componentes/Servicios.tsx'
import { SobreMi } from '../componentes/SobreMi.tsx'
import { Trazo } from '../componentes/Trazo.tsx'
import type { Contenido, IdSeccion } from '../contenido/tipos.ts'

/** Secciones de la página, en orden. */
const SECCIONES: IdSeccion[] = ['servicios', 'proyectos', 'como-trabajo', 'sobre-mi', 'contacto']

export function Inicio({ contenido }: { contenido: Contenido }) {
  const { portada, secciones } = contenido
  const cuerpo: Record<IdSeccion, ReactNode> = {
    servicios: <Servicios servicios={contenido.servicios} />,
    proyectos: <Proyectos textos={contenido.proyectos} comun={contenido.comun} />,
    'como-trabajo': <ComoTrabajo textos={contenido.comoTrabajo} />,
    'sobre-mi': <SobreMi textos={contenido.sobreMi} />,
    contacto: <Contacto textos={contenido.contacto} comun={contenido.comun} />,
  }
  return (
    <>
      <section id="inicio" aria-labelledby="titulo-portada" className="bg-crema-2 lg:scroll-mt-20">
        {/* `@container`: la flecha del botón solo aparece si la columna mide 17 rem o más. */}
        <div className="contenedor @container grid grid-cols-1 gap-y-5 py-7 sm:grid-cols-[minmax(0,1fr)_auto] sm:gap-x-10 sm:gap-y-8 sm:py-14 sm:bajo:gap-y-4 sm:bajo:py-5 lg:grid-cols-[minmax(0,1fr)_minmax(0,30%)] lg:py-20">
          <div className="sm:self-end">
            <p className="text-[0.9375rem] font-medium text-conac">{portada.antetitulo}</p>
            <h1 id="titulo-portada" className="mt-2 pb-[0.35em] text-h1 font-medium bajo:text-[2.75rem]">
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
              200 %), el pollito baja. Desde sm la fila se disuelve y el pollito va a la derecha.
              `fila-accion` acerca el botón a la lista (ver global.css). */}
          <div className="fila-accion flex flex-wrap items-center justify-between gap-x-4 gap-y-3 sm:contents">
            <div className="sm:self-start">
              <Boton href="#contacto" flecha>
                {portada.boton}
              </Boton>
            </div>
            <Pollito />
          </div>
        </div>
      </section>
      {/* Separación constante entre bloques (24 px; 40 px desde lg), también antes del primero y
          después del último: así la tarjeta de Contacto no se funde con el pie azul marino. */}
      <div className="flex flex-col gap-6 py-6 lg:gap-10 lg:py-10">
        {SECCIONES.map((id) => (
          <Seccion key={id} id={id} titulo={secciones[id].titulo} entradilla={secciones[id].entradilla}>
            {cuerpo[id]}
          </Seccion>
        ))}
      </div>
    </>
  )
}
