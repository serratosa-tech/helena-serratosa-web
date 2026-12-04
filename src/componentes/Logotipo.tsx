import type { Contenido } from '../contenido/tipos.ts'

interface Props {
  nombre: Contenido['nombre']
  /** `claro` sobre crema; `oscuro` sobre azul marino (cambia el coñac por coñac claro). */
  fondo?: 'claro' | 'oscuro'
}

/** Logotipo de texto: «Helena» en Poppins 500 coñac y «Serratosa» en Poppins 400. */
export function Logotipo({ nombre, fondo = 'claro' }: Props) {
  const oscuro = fondo === 'oscuro'
  return (
    <span className="text-logotipo">
      <span className={oscuro ? 'font-medium text-conac-claro' : 'font-medium text-conac'}>{nombre.pila}</span>{' '}
      <span className={oscuro ? 'text-crema' : 'text-azul-marino'}>{nombre.apellido}</span>
    </span>
  )
}
