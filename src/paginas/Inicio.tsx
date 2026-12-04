import { Boton } from '../componentes/Boton.tsx'
import { Pollito } from '../componentes/Pollito.tsx'
import { Seccion } from '../componentes/Seccion.tsx'
import type { Contenido, IdSeccion } from '../contenido/tipos.ts'

/** Secciones que se completan en las fases siguientes (de momento, solo su H2). */
const ESQUELETO: IdSeccion[] = ['servicios', 'proyectos', 'como-trabajo', 'sobre-mi', 'contacto']

export function Inicio({ contenido }: { contenido: Contenido }) {
  const { portada, nombre, secciones } = contenido
  return (
    <>
      <section id="inicio" aria-labelledby="titulo-portada" className="bg-crema-2 lg:scroll-mt-20">
        <div className="contenedor grid items-center gap-x-10 gap-y-6 py-12 sm:grid-cols-[minmax(0,1fr)_auto] sm:py-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,30%)] lg:py-24">
          <div>
            <p className="text-entradilla font-medium text-conac">{nombre.completo}</p>
            <h1 id="titulo-portada" className="mt-3 text-h1 font-medium">
              {portada.titulo}
            </h1>
            <ul className="mt-5 flex flex-wrap gap-x-3 gap-y-1 text-entradilla">
              {portada.servicios.map((servicio, i) => (
                <li key={servicio} className="flex items-center gap-x-3">
                  {i > 0 && (
                    <span aria-hidden="true" className="text-conac">
                      ·
                    </span>
                  )}
                  {servicio}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Boton href="#contacto" flecha>
                {portada.boton}
              </Boton>
            </div>
          </div>
          <Pollito />
        </div>
      </section>
      {ESQUELETO.map((id) => (
        <Seccion key={id} id={id} titulo={secciones[id].titulo} />
      ))}
    </>
  )
}
