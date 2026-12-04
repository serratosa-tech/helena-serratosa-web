/**
 * Pollito de la portada. Es decorativo (el nombre y el mensaje ya están en texto), así que
 * lleva `alt=""`. Se genera desde el original con sharp (ver CLAUDE.md) en 1x y 2x.
 * La clase `pollito` funde los bordes con una máscara radial sobre el fondo crema-2.
 */
const ANCHO = 360
const ALTO = 402
const base = '/img/pollito-portatil'
const conjunto = (formato: string) => `${base}-360.${formato} 360w, ${base}-720.${formato} 720w`
/** Anchos reales en CSS: 160 px en móvil, 176 px desde sm y hasta 360 px (30 % de la rejilla) desde lg. */
const SIZES = '(min-width: 64rem) 360px, (min-width: 40rem) 176px, 160px'

export function Pollito() {
  return (
    // Anchos en px (no en rem) para que coincidan con `sizes` y no crezcan con la letra al 200 %.
    <picture className="block w-[160px] justify-self-end sm:w-[176px] lg:w-full lg:max-w-[360px]">
      <source type="image/avif" srcSet={conjunto('avif')} sizes={SIZES} />
      <source type="image/webp" srcSet={conjunto('webp')} sizes={SIZES} />
      <img
        src={`${base}-360.webp`}
        width={ANCHO}
        height={ALTO}
        alt=""
        decoding="async"
        // En 360×740 y 1280×800 es el elemento LCP (medido con PerformanceObserver).
        fetchPriority="high"
        className="pollito block h-auto w-full"
      />
    </picture>
  )
}
