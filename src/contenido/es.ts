import type { Contenido } from './tipos.ts'

export const es: Contenido = {
  idioma: 'es',
  nombre: { pila: 'Helena', apellido: 'Serratosa', completo: 'Helena Serratosa' },
  saltarAlContenido: 'Saltar al contenido',
  cabecera: {
    etiquetaInicio: 'Helena Serratosa, ir a la portada',
    etiquetaNavegacion: 'Principal',
    anclas: ['servicios', 'proyectos', 'como-trabajo', 'sobre-mi'],
    hablemos: 'Hablemos',
  },
  secciones: {
    servicios: { titulo: 'Servicios' },
    proyectos: { titulo: 'Proyectos' },
    'como-trabajo': { titulo: 'Cómo trabajo' },
    'sobre-mi': { titulo: 'Sobre mí' },
    contacto: { titulo: 'Contacto' },
  },
  portada: {
    meta: {
      titulo: 'Helena Serratosa · Apps web a medida para pymes',
      descripcion:
        'Desarrolladora de apps web a medida para pymes: sistemas de reservas, paneles de gestión y webs rápidas. Desde Olot (Girona), en remoto.',
    },
    antetitulo: 'Desarrolladora full stack · En remoto',
    titulo: { antes: 'Apps web a medida para', destacado: 'pymes' },
    servicios: ['Reservas', 'Paneles de gestión', 'Webs rápidas'],
    boton: 'Hablemos',
  },
  legales: {
    avisoLegal: {
      meta: {
        titulo: 'Aviso legal · Helena Serratosa',
        descripcion: 'Aviso legal de la web de Helena Serratosa, desarrolladora de apps web a medida para pymes.',
      },
      titulo: 'Aviso legal',
      enlace: 'Aviso legal',
      pendiente: 'Contenido pendiente.',
    },
    privacidad: {
      meta: {
        titulo: 'Política de privacidad · Helena Serratosa',
        descripcion: 'Política de privacidad de la web de Helena Serratosa, desarrolladora de apps web a medida para pymes.',
      },
      titulo: 'Política de privacidad',
      enlace: 'Privacidad',
      pendiente: 'Contenido pendiente.',
    },
    cookies: {
      meta: {
        titulo: 'Política de cookies · Helena Serratosa',
        descripcion: 'Política de cookies de la web de Helena Serratosa, desarrolladora de apps web a medida para pymes.',
      },
      titulo: 'Política de cookies',
      enlace: 'Cookies',
      pendiente: 'Contenido pendiente.',
    },
  },
  noEncontrada: {
    meta: {
      titulo: 'Página no encontrada · Helena Serratosa',
      descripcion: 'La página que buscas no existe en la web de Helena Serratosa.',
    },
    titulo: 'Esta página no existe',
    texto: 'Puede que el enlace esté mal escrito o que la página haya cambiado de dirección.',
    boton: 'Volver a la portada',
  },
  pie: {
    ubicacion: 'Olot (Girona) · Trabajo en remoto',
    etiquetaLegal: 'Información legal',
    derechos: (anio) => `© ${anio} Helena Serratosa`,
  },
}
