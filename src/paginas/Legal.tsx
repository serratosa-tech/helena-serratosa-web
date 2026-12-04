import type { PaginaLegal } from '../contenido/tipos.ts'

/** Página legal provisional: H1 y aviso de contenido pendiente (se redacta en la fase de legal). */
export function Legal({ pagina }: { pagina: PaginaLegal }) {
  return (
    <div className="contenedor py-16 lg:py-24">
      <h1 className="text-h1-pagina font-medium">{pagina.titulo}</h1>
      <p className="mt-6">{pagina.pendiente}</p>
    </div>
  )
}
