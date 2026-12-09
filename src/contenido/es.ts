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
    servicios: { titulo: 'Servicios', entradilla: 'Lo que puedo construir para tu negocio' },
    proyectos: {
      titulo: 'Proyectos',
      entradilla: 'Negocios ficticios, apps reales: con base de datos, usuarios y publicadas.',
    },
    'como-trabajo': { titulo: 'Cómo trabajo' },
    'sobre-mi': { titulo: 'Sobre mí' },
    contacto: { titulo: 'Contacto' },
  },
  servicios: [
    {
      icono: 'reservas',
      titulo: 'Sistemas de reservas',
      texto:
        'Tus clientes reservan solos, a cualquier hora, y tú lo ves todo en un panel: plazas, horarios y avisos.',
      puntos: ['Reservas 24/7', 'Avisos automáticos', 'Lista de espera'],
    },
    {
      icono: 'paneles',
      titulo: 'Paneles de gestión',
      texto: 'Clientes, pedidos o presupuestos en un solo sitio, con acceso por usuario y los datos protegidos.',
    },
    {
      icono: 'webs',
      titulo: 'Webs rápidas',
      texto: 'Webs que cargan al instante en el móvil, accesibles y preparadas para aparecer en Google.',
    },
  ],
  proyectos: {
    etiquetaPropio: 'Proyecto propio · negocio ficticio',
    enDesarrollo: 'En desarrollo',
    etiquetaTecnologias: 'Tecnologías',
    verWeb: 'Ver web',
    codigo: 'Código',
    de: 'de',
    nuevaPestana: '(se abre en otra pestaña)',
    lista: [
      {
        id: 'basalto',
        nombre: 'Basalto',
        subtitulo: 'Estudio de interiorismo y reformas',
        descripcion:
          'Software de gestión con presupuestos por partidas, PDF de marca y portal privado del cliente con firma en el móvil y avance de obra.',
        tecnologias: ['React', 'TypeScript', 'Supabase', 'PDF'],
        web: 'https://basalto-estudio.pages.dev',
        capturas: {
          escritorio:
            'Portada de Basalto en un ordenador: comparador del antes y el después de una cocina reformada en Ruzafa.',
          movil: 'Portada de Basalto en un móvil, con el mismo comparador de la cocina antes y después de la reforma.',
        },
      },
      {
        id: 'lumbra',
        nombre: 'Lumbra Pilates',
        subtitulo: 'Estudio de pilates',
        descripcion: 'Reservas de clases con plazas y panel del estudio, con los datos protegidos por usuario.',
        tecnologias: ['React', 'Supabase (Auth y RLS)', 'Cloudflare Pages', 'PageSpeed 100'],
        web: 'https://lumbra-pilates.pages.dev',
        codigo: 'https://github.com/serratosa-tech/lumbra-pilates',
        capturas: {
          escritorio:
            'Portada de Lumbra Pilates en un ordenador: «Muévete despacio. Hazte fuerte.», botón de reservar clase y tarjeta con la próxima clase y sus plazas libres.',
          movil: 'Portada de Lumbra Pilates en un móvil, con el titular y los botones de reservar clase y ver horario.',
        },
      },
      {
        id: 'obaga',
        nombre: 'Obaga',
        subtitulo: 'Reserva directa para alquiler vacacional',
        descripcion:
          'Web de marca con reserva directa, portal del huésped con check-in online y backoffice con calendario, tarifas por temporada y sincronización con Booking y Airbnb.',
        tecnologias: ['React', 'TypeScript', 'Supabase'],
        // En catalán: es el lema de la marca. `idioma` lo marca con lang="ca" para los lectores de pantalla.
        lema: { texto: 'Cases rurals a la Garrotxa', idioma: 'ca' },
        enDesarrollo: true,
      },
    ],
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
