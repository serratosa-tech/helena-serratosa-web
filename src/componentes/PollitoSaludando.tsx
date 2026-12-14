/**
 * Pollito saludando, decorativo (`alt=""`). Se genera desde el original con sharp (ver CLAUDE.md):
 * cuadrado, sin voltear (ya mira hacia el texto), en 320 y 640 px.
 * Va siempre en un medallón: círculo crema-2 (el color del fondo de la foto) y dentro la imagen
 * con la máscara radial `pollito`, que funde sus bordes con el círculo. Fundida directamente sobre
 * azul marino (Contacto) dejaría un halo claro, y sobre crema (404) un halo más oscuro.
 * Anchos en px (no en rem) para que coincidan con `sizes` y no crezcan con la letra al 200 %.
 */
const base = '/img/pollito-saludando'
const conjunto = (formato: string) => `${base}-320.${formato} 320w, ${base}-640.${formato} 640w`

const VARIANTES = {
  contacto: {
    clase: 'w-[120px] md:w-[200px] lg:w-[240px]',
    sizes: '(min-width: 64rem) 240px, (min-width: 48rem) 200px, 120px',
    carga: 'lazy',
  },
  '404': {
    clase: 'w-[160px] md:w-[280px]',
    sizes: '(min-width: 48rem) 280px, 160px',
    carga: 'eager',
  },
} as const

export function PollitoSaludando({ donde, className = '' }: { donde: keyof typeof VARIANTES; className?: string }) {
  const v = VARIANTES[donde]
  return (
    <picture className={`block shrink-0 rounded-full bg-crema-2 ${v.clase} ${className}`}>
      <source type="image/avif" srcSet={conjunto('avif')} sizes={v.sizes} />
      <source type="image/webp" srcSet={conjunto('webp')} sizes={v.sizes} />
      <img
        src={`${base}-320.webp`}
        width={320}
        height={320}
        alt=""
        loading={v.carga}
        decoding="async"
        className="pollito block h-auto w-full"
      />
    </picture>
  )
}
