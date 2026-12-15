import type { BloqueLegal, Contenido, EnlaceEnTexto, PaginaLegal, TextoRico } from '../contenido/tipos.ts'

type Comun = Contenido['comun']

/**
 * Enlace dentro de un texto legal. Va siempre subrayado (dentro de un párrafo no basta el color) y
 * el subrayado engorda al pasar o enfocar, igual en los dos casos. Los externos se abren en otra
 * pestaña y lo avisan a los lectores de pantalla.
 */
function Enlace({ enlace, comun }: { enlace: EnlaceEnTexto; comun: Comun }) {
  const clase =
    'font-medium underline decoration-(--acento) decoration-1 underline-offset-[0.22em] [overflow-wrap:anywhere] hover:decoration-2 focus-visible:decoration-2'
  if (!enlace.externo) {
    // El correo puede partirse tras la arroba (con la letra al 200 % no cabe entero en 320 px).
    const arroba = enlace.url.startsWith('mailto:') ? enlace.texto.indexOf('@') : -1
    return (
      <a href={enlace.url} className={clase}>
        {arroba === -1 ? (
          enlace.texto
        ) : (
          <>
            {enlace.texto.slice(0, arroba + 1)}
            <wbr />
            {enlace.texto.slice(arroba + 1)}
          </>
        )}
      </a>
    )
  }
  return (
    <a href={enlace.url} target="_blank" rel="noopener noreferrer" className={clase}>
      {enlace.texto}
      <span className="sr-only"> {comun.nuevaPestana}</span>
    </a>
  )
}

function Texto({ texto, comun }: { texto: TextoRico; comun: Comun }) {
  return texto.map((trozo, i) =>
    typeof trozo === 'string' ? trozo : <Enlace key={i} enlace={trozo} comun={comun} />,
  )
}

function Bloque({ bloque, comun }: { bloque: BloqueLegal; comun: Comun }) {
  switch (bloque.tipo) {
    case 'parrafo':
      return (
        <p className="mt-4">
          <Texto texto={bloque.texto} comun={comun} />
        </p>
      )
    case 'lista':
      // Viñeta de 6 px en `--acento` y sangría en px, como la lista de Sistemas de reservas.
      return (
        <ul className="mt-4 flex flex-col gap-y-2">
          {bloque.elementos.map((elemento, i) => (
            <li
              key={i}
              className="relative pl-[16px] before:absolute before:top-[calc(0.825em-3px)] before:left-0 before:size-[6px] before:rounded-full before:bg-(--acento)"
            >
              <Texto texto={elemento} comun={comun} />
            </li>
          ))}
        </ul>
      )
    case 'datos':
      // Tarjeta crema-2: etiqueta encima del valor en móvil y a dos columnas desde sm.
      // Relleno en px para que la columna no se estreche con la letra al 200 %.
      return (
        <dl className="mt-4 grid grid-cols-1 gap-x-6 rounded-tarjeta bg-crema-2 p-[20px] sm:grid-cols-[auto_1fr] sm:p-[28px]">
          {bloque.filas.map((fila) => (
            <div key={fila.etiqueta} className="grid grid-cols-subgrid py-2 first:pt-0 last:pb-0 sm:col-span-2">
              <dt className="text-sm font-medium text-conac sm:pt-[0.15em]">{fila.etiqueta}</dt>
              <dd className="[overflow-wrap:anywhere]">
                {typeof fila.valor === 'string' ? fila.valor : <Enlace enlace={fila.valor} comun={comun} />}
              </dd>
            </div>
          ))}
        </dl>
      )
  }
}

/** Página legal: H1, fecha de actualización y un H2 por apartado, en una columna de lectura. */
export function Legal({ pagina, comun }: { pagina: PaginaLegal; comun: Comun }) {
  return (
    <div className="contenedor py-12 lg:py-20">
      {/* Con la letra al 200 % en 320 px, palabras como «precontractuales» no caben en la columna:
          se parten en vez de desbordar. A tamaño normal no cambia nada (solo actúa si no caben). */}
      <article className="max-w-[42rem] leading-[1.65] [overflow-wrap:break-word]">
        <h1 className="text-h1-pagina font-medium">{pagina.titulo}</h1>
        <p className="mt-3 text-sm">{pagina.actualizado}</p>
        {pagina.introduccion && (
          <p className="mt-8 text-entradilla">
            <Texto texto={pagina.introduccion} comun={comun} />
          </p>
        )}
        {pagina.apartados.map((apartado) => (
          <section key={apartado.id} className="mt-10 lg:mt-12">
            <h2 id={apartado.id} className="scroll-mt-24 text-h3 font-medium">
              {apartado.titulo}
            </h2>
            {apartado.bloques.map((bloque, i) => (
              <Bloque key={i} bloque={bloque} comun={comun} />
            ))}
          </section>
        ))}
      </article>
    </div>
  )
}
