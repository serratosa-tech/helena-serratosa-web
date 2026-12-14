import { ArrowUpRight, type LucideIcon } from 'lucide-react'

interface Props {
  href: string
  texto: string
  /** Texto solo para lectores de pantalla tras el visible, p. ej. «de Basalto (se abre en otra pestaña)». */
  aviso: string
  Icono?: LucideIcon
}

/**
 * Enlace a otra web: se abre en otra pestaña (`noopener noreferrer`) y lo avisa a los lectores de
 * pantalla. Icono en el color de acento y subrayado que crece al pasar o enfocar.
 */
export function EnlaceExterno({ href, texto, aviso, Icono = ArrowUpRight }: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="enlace-subrayado inline-flex min-h-11 items-center gap-1.5 font-medium"
    >
      <Icono aria-hidden="true" strokeWidth={1.5} className="size-[1.15em] shrink-0 text-(--acento)" />
      {texto}
      <span className="sr-only"> {aviso}</span>
    </a>
  )
}
