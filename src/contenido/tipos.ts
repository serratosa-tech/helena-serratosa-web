/**
 * Forma de los textos de la web. Cada idioma (hoy `es`; en la v2, `ca` y `en`) exporta un
 * objeto `Contenido`, y los componentes solo leen de él: ningún texto va suelto en el JSX.
 */

export type Idioma = 'es'

/** Secciones de la página de inicio, en orden. Sus ids son las anclas de la cabecera. */
export type IdSeccion = 'servicios' | 'proyectos' | 'como-trabajo' | 'sobre-mi' | 'contacto'

export interface Metadatos {
  titulo: string
  descripcion: string
}

/** Enlace dentro de un texto legal (`mailto:` o una web externa, que se abre en otra pestaña). */
export interface EnlaceEnTexto {
  texto: string
  url: string
  externo?: boolean
}

/** Texto con enlaces intercalados: los trozos de texto y los enlaces van en orden. */
export type TextoRico = (string | EnlaceEnTexto)[]

/** Fila de una tabla de datos (por ejemplo, los del titular). */
export interface FilaDatos {
  etiqueta: string
  valor: string | EnlaceEnTexto
}

export type BloqueLegal =
  | { tipo: 'parrafo'; texto: TextoRico }
  | { tipo: 'lista'; elementos: TextoRico[] }
  | { tipo: 'datos'; filas: FilaDatos[] }

export interface ApartadoLegal {
  /** Ancla del apartado (`id` del H2). */
  id: string
  titulo: string
  bloques: BloqueLegal[]
}

export interface PaginaLegal {
  meta: Metadatos
  titulo: string
  /** Texto corto del enlace en el pie. */
  enlace: string
  /** «Última actualización: …», bajo el H1. */
  actualizado: string
  introduccion?: TextoRico
  apartados: ApartadoLegal[]
}

/** Clave del icono de un servicio: el componente la traduce a un icono de lucide. */
export type IconoServicio = 'reservas' | 'paneles' | 'webs'

export interface Servicio {
  icono: IconoServicio
  titulo: string
  texto: string
  /** Lista corta opcional (solo la usa la tarjeta grande). */
  puntos?: string[]
}

export interface Proyecto {
  /** Prefijo de los archivos de `public/img/proyectos/` y de los ids del HTML. */
  id: string
  nombre: string
  /** Línea corta bajo el nombre (opcional). */
  subtitulo?: string
  descripcion: string
  tecnologias: string[]
  web?: string
  codigo?: string
  /** Texto alternativo de cada captura; sin capturas, la tarjeta muestra un panel tipográfico. */
  capturas?: { escritorio: string; movil: string }
  /** Panel tipográfico (sin capturas): lema bajo el nombre y su idioma si no es el de la página. */
  lema?: { texto: string; idioma?: string }
  enDesarrollo?: boolean
}

export interface PasoTrabajo {
  titulo: string
  texto: string
}

export interface EnlaceContacto {
  texto: string
  url: string
}

export interface Contenido {
  idioma: Idioma
  nombre: { pila: string; apellido: string; completo: string }
  saltarAlContenido: string
  /** Textos compartidos por varios componentes. */
  comun: {
    /** Preposición entre el texto de un enlace y su destino, solo para lectores de pantalla. */
    de: string
    /** Aviso para lectores de pantalla en los enlaces que se abren en otra pestaña. */
    nuevaPestana: string
  }
  cabecera: {
    etiquetaInicio: string
    etiquetaNavegacion: string
    /** Anclas visibles desde escritorio (Contacto va en el botón). */
    anclas: IdSeccion[]
    hablemos: string
  }
  /** `entradilla`: frase opcional bajo el H2. */
  secciones: Record<IdSeccion, { titulo: string; entradilla?: string }>
  servicios: Servicio[]
  proyectos: {
    enDesarrollo: string
    etiquetaTecnologias: string
    verWeb: string
    codigo: string
    lista: Proyecto[]
  }
  /** Pasos numerados de «Cómo trabajo» (01-04) y el botón final a Contacto. */
  comoTrabajo: {
    pasos: PasoTrabajo[]
    boton: string
  }
  sobreMi: {
    parrafos: string[]
    /** Línea discreta bajo el texto, separada por puntos (`lista-puntos`). */
    datos: string[]
    altFoto: string
  }
  contacto: {
    /** Correo visible y destino del `mailto:` (sale de la constante `CORREO` de cada idioma). */
    correo: string
    /** Enlaces externos (LinkedIn y GitHub); se abren en otra pestaña. */
    enlaces: EnlaceContacto[]
    cv: EnlaceContacto
  }
  portada: {
    meta: Metadatos
    /** Línea corta en coñac encima del H1. */
    antetitulo: string
    /** H1 en dos partes: `destacado` es la última palabra, en coñac y con el trazo a mano debajo. */
    titulo: { antes: string; destacado: string }
    servicios: string[]
    boton: string
  }
  /** Datos para buscadores y redes (Open Graph, JSON-LD y manifest). */
  seo: {
    nombreSitio: string
    /** Nombre corto del manifest. */
    nombreCorto: string
    /** Puesto en el JSON-LD (`jobTitle`). */
    puesto: string
    /** Texto alternativo de la imagen para compartir. */
    altImagen: string
    /** Datos de la persona en el JSON-LD. */
    localidad: string
    region: string
    pais: string
    idiomas: string[]
  }
  legales: {
    avisoLegal: PaginaLegal
    privacidad: PaginaLegal
    cookies: PaginaLegal
  }
  noEncontrada: {
    meta: Metadatos
    titulo: string
    texto: string
    boton: string
  }
  pie: {
    ubicacion: string
    etiquetaLegal: string
    derechos: (anio: number) => string
  }
}
