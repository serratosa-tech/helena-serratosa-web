import type { Contenido } from '../contenido/tipos.ts'
import { ancla } from '../rutas.ts'
import { Boton } from './Boton.tsx'
import { Logotipo } from './Logotipo.tsx'

/**
 * Cabecera sin JavaScript. En escritorio (lg): anclas y botón, fija arriba.
 * En móvil: solo el nombre y «Hablemos»; si no caben en una línea (letra al 200 %), el botón baja.
 */
export function Cabecera({ contenido }: { contenido: Contenido }) {
  const { cabecera, secciones, nombre } = contenido
  return (
    <header className="border-b border-crema-2 bg-crema lg:sticky lg:top-0 lg:z-20">
      <div className="contenedor flex flex-wrap items-center justify-between gap-x-4 gap-y-2 py-3 lg:gap-x-8">
        <a href="/" aria-label={cabecera.etiquetaInicio} className="inline-flex min-h-11 items-center rounded-sm">
          <Logotipo nombre={nombre} />
        </a>
        <nav aria-label={cabecera.etiquetaNavegacion} className="hidden lg:ml-auto lg:block">
          <ul className="flex items-center gap-8">
            {cabecera.anclas.map((id) => (
              <li key={id}>
                <a href={ancla(id)} className="enlace-subrayado inline-flex min-h-11 items-center">
                  {secciones[id].titulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <Boton href={ancla('contacto')} tamano="compacto">
          {cabecera.hablemos}
        </Boton>
      </div>
    </header>
  )
}
