/**
 * Pollito de la portada. Es decorativo (el mensaje ya está en texto), así que lleva `alt=""`.
 * Se genera desde el original con sharp (ver CLAUDE.md) en 1x y 2x, volteado en los propios
 * archivos para que mire hacia el texto.
 * La clase `pollito` funde los bordes con una máscara radial sobre el fondo crema-2.
 */
const ANCHO = 360
const ALTO = 402
const base = '/img/pollito-portatil'
const conjunto = (formato: string) => `${base}-360.${formato} 360w, ${base}-720.${formato} 720w`
/** Anchos reales en CSS: 110-130 px en móvil, 200 px desde sm y hasta 360 px (30 % de la rejilla) desde lg. */
const SIZES = '(min-width: 64rem) 360px, (min-width: 40rem) 200px, 130px'

export function Pollito() {
  return (
    // Anchos en px (no en rem) para que coincidan con `sizes` y no crezcan con la letra al 200 %.
    // Móvil: a la derecha del botón, con el ancho de `--pollito` (lo define `fila-accion`).
    // Desde sm: columna derecha, a toda la altura de la portada.
    <picture className="block w-(--pollito) shrink-0 sm:col-start-2 sm:row-span-2 sm:row-start-1 sm:w-[200px] sm:self-center sm:justify-self-end sm:bajo:w-[176px] lg:w-full lg:max-w-[360px] lg:bajo:w-full">
      <source type="image/avif" srcSet={conjunto('avif')} sizes={SIZES} />
      <source type="image/webp" srcSet={conjunto('webp')} sizes={SIZES} />
      <img
        src={`${base}-360.webp`}
        width={ANCHO}
        height={ALTO}
        alt=""
        decoding="async"
        fetchPriority="high"
        className="pollito block h-auto w-full"
      />
    </picture>
  )
}
