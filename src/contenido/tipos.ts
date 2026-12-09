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

export interface PaginaLegal {
  meta: Metadatos
  titulo: string
  /** Texto corto del enlace en el pie. */
  enlace: string
  pendiente: string
}

export interface Contenido {
  idioma: Idioma
  nombre: { pila: string; apellido: string; completo: string }
  saltarAlContenido: string
  cabecera: {
    etiquetaInicio: string
    etiquetaNavegacion: string
    /** Anclas visibles desde escritorio (Contacto va en el botón). */
    anclas: IdSeccion[]
    hablemos: string
  }
  secciones: Record<IdSeccion, { titulo: string }>
  portada: {
    meta: Metadatos
    /** Línea corta en coñac encima del H1. */
    antetitulo: string
    /** H1 en dos partes: `destacado` es la última palabra, en coñac y con el trazo a mano debajo. */
    titulo: { antes: string; destacado: string }
    servicios: string[]
    boton: string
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
