import type { Contenido, EnlaceEnTexto, FilaDatos } from './tipos.ts'

/** Correo de contacto: única fuente (texto visible y `mailto:`). Cambiará al del dominio. */
const CORREO = 'serratosah@gmail.com'
const correo: EnlaceEnTexto = { texto: CORREO, url: `mailto:${CORREO}` }

/** Datos de la titular (LSSI-CE, art. 10): los comparten el aviso legal y la privacidad. */
const TITULAR = {
  nombre: 'Helena Serratosa Francás, autónoma',
  nif: '47851880N',
  domicilio: 'C/ Pare Roca, 1, 17800 Olot (Girona), España',
  actividad: 'Desarrollo de aplicaciones web',
}
const filasTitular = (etiqueta: string): FilaDatos[] => [
  { etiqueta, valor: TITULAR.nombre },
  { etiqueta: 'NIF', valor: TITULAR.nif },
  { etiqueta: 'Domicilio', valor: TITULAR.domicilio },
  { etiqueta: 'Correo', valor: correo },
  { etiqueta: 'Actividad', valor: TITULAR.actividad },
]

const ACTUALIZADO = 'Última actualización: diciembre de 2026'

/*
 * Ojo: los textos legales llevan caracteres invisibles a propósito.
 * - Guiones blandos (U+00AD) en las palabras más largas (consenti·miento, precon·trac·tuales,
 *   responsa·bili·dades, transfe·rencias, interna·cionales, Recla·maciones, almace·namiento): con la
 *   letra al 200 % en 320 px no caben enteras y así se parten por la sílaba, con guion.
 * - «UE‑EE. UU.» lleva un guion que no separa (U+2011) y un espacio que no separa (U+00A0).
 */

export const es: Contenido = {
  idioma: 'es',
  nombre: { pila: 'Helena', apellido: 'Serratosa', completo: 'Helena Serratosa' },
  saltarAlContenido: 'Saltar al contenido',
  comun: {
    de: 'de',
    nuevaPestana: '(se abre en otra pestaña)',
  },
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
    'como-trabajo': {
      titulo: 'Cómo trabajo',
      entradilla: 'Un proceso claro, de la primera conversación a la publicación.',
    },
    'sobre-mi': { titulo: 'Sobre mí' },
    contacto: {
      titulo: 'Hablemos',
      entradilla: 'Cuéntame qué necesita tu negocio y te respondo en menos de 24 horas laborables.',
    },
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
    enDesarrollo: 'En desarrollo',
    etiquetaTecnologias: 'Tecnologías',
    verWeb: 'Ver web',
    codigo: 'Código',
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
  comoTrabajo: {
    pasos: [
      {
        titulo: 'Entiendo tu negocio',
        texto:
          'Antes de escribir código, hablamos: cómo trabajas hoy, qué te hace perder tiempo y qué necesitas que haga la app.',
      },
      {
        titulo: 'Desarrollo con IA, supervisado por mí',
        texto:
          'Construyo con Claude Code a partir de planes que reviso uno a uno. La IA acelera el trabajo; las decisiones y la revisión del código son mías.',
      },
      {
        titulo: 'Probado en móvil y escritorio',
        texto:
          'Cada entrega se prueba en varios tamaños de pantalla, con la letra ampliada y con accesibilidad AA, y se optimiza para que cargue rápido.',
      },
      {
        titulo: 'Seguridad revisada por mí',
        texto:
          'Antes de publicar, compruebo quién puede ver y cambiar cada dato, con una segunda cuenta y sin sesión.',
      },
    ],
    boton: 'Cuéntame tu proyecto',
  },
  sobreMi: {
    parrafos: [
      'Antes de escribir código pasé casi veinte años tratando con clientes cada día: primero coordinando el equipo de un salón y después al frente de mi propio negocio. Sé lo que es cuadrar una agenda, atender con prisa y que las cuentas salgan.',
      'Hoy pongo esa experiencia al servicio de las pymes como desarrolladora full stack: construyo apps web con React, TypeScript y Supabase, uso la IA como herramienta y aplico el criterio de quien ha llevado un negocio.',
    ],
    datos: ['Olot (Girona)', 'En remoto', 'Español y catalán'],
    altFoto: 'Retrato de Helena Serratosa',
  },
  contacto: {
    correo: CORREO,
    enlaces: [
      { texto: 'LinkedIn', url: 'https://www.linkedin.com/in/helena-serratosa' },
      { texto: 'GitHub', url: 'https://github.com/serratosa-tech' },
    ],
    cv: { texto: 'Descargar CV (PDF)', url: '/cv-helena-serratosa.pdf' },
  },
  portada: {
    meta: {
      titulo: 'Helena Serratosa · Apps web a medida para pymes',
      descripcion:
        'Desarrolladora full stack en remoto: sistemas de reservas, paneles de gestión y webs rápidas para pymes, con React, TypeScript y Supabase.',
    },
    antetitulo: 'Desarrolladora full stack · En remoto',
    titulo: { antes: 'Apps web a medida para', destacado: 'pymes' },
    servicios: ['Reservas', 'Paneles de gestión', 'Webs rápidas'],
    boton: 'Hablemos',
  },
  seo: {
    nombreSitio: 'Helena Serratosa',
    nombreCorto: 'Helena S.',
    puesto: 'Desarrolladora full stack',
    altImagen: 'Helena Serratosa. Apps web a medida para pymes, junto a un pollito azul marino con gafas que trabaja con un portátil.',
    localidad: 'Olot',
    region: 'Girona',
    pais: 'ES',
    idiomas: ['es', 'ca'],
  },
  legales: {
    avisoLegal: {
      meta: {
        titulo: 'Aviso legal · Helena Serratosa',
        descripcion: 'Aviso legal de la web de Helena Serratosa, desarrolladora de apps web a medida para pymes.',
      },
      titulo: 'Aviso legal',
      enlace: 'Aviso legal',
      actualizado: ACTUALIZADO,
      introduccion: [
        'En cumplimiento del artículo 10 de la Ley 34/2002, de 11 de julio, de servicios de la sociedad de la información y de comercio electrónico (LSSI-CE), estos son los datos de la titular de esta web.',
      ],
      apartados: [
        { id: 'titular', titulo: 'Datos de la titular', bloques: [{ tipo: 'datos', filas: filasTitular('Titular') }] },
        {
          id: 'condiciones',
          titulo: 'Condiciones de uso',
          bloques: [
            {
              tipo: 'parrafo',
              texto: [
                'Esta web presenta los servicios profesionales de Helena Serratosa y sirve como medio de contacto. Acceder a ella es gratuito y no exige registro.',
              ],
            },
            {
              tipo: 'parrafo',
              texto: [
                'Quien la visita se compromete a usar sus contenidos de forma adecuada, conforme a la ley, a la buena fe y a este aviso legal, y a no utilizarlos para actividades ilícitas ni para dañar la web o a terceros.',
              ],
            },
            {
              tipo: 'parrafo',
              texto: [
                'La titular puede modificar en cualquier momento los contenidos de la web y este aviso legal. La versión vigente es la publicada en esta página.',
              ],
            },
          ],
        },
        {
          id: 'propiedad',
          titulo: 'Propiedad intelectual e industrial',
          bloques: [
            {
              tipo: 'parrafo',
              texto: [
                'Los textos, el diseño, las imágenes propias y el código de esta web pertenecen a Helena Serratosa o se usan con licencia. No se permite reproducirlos, distribuirlos ni transformarlos sin su autorización previa por escrito, salvo para uso personal y privado.',
              ],
            },
            {
              tipo: 'parrafo',
              texto: [
                'Los proyectos de demostración (Basalto, Lumbra Pilates y Obaga) son negocios ficticios creados para enseñar el trabajo de la titular. Sus nombres, logotipos, marcas y capturas no representan a ninguna empresa real.',
              ],
            },
          ],
        },
        {
          id: 'enlaces',
          titulo: 'Enlaces externos',
          bloques: [
            {
              tipo: 'parrafo',
              texto: [
                'La web incluye enlaces a sitios de terceros, como LinkedIn, GitHub o las webs de demostración. Se ofrecen solo como información: la titular no controla esos sitios ni responde de sus contenidos, de su disponibilidad ni de sus políticas de privacidad.',
              ],
            },
            {
              tipo: 'parrafo',
              texto: [
                'Si la titular tiene conocimiento efectivo de que un sitio enlazado contiene información ilícita, retirará el enlace con diligencia. Puedes avisar escribiendo a ',
                correo,
                '.',
              ],
            },
          ],
        },
        {
          id: 'legislacion',
          titulo: 'Legislación aplicable',
          bloques: [
            {
              tipo: 'parrafo',
              texto: [
                'Este aviso legal se rige por la legislación española. Cualquier controversia se someterá a los juzgados y tribunales que correspondan según la ley; si quien la plantea es una persona consumidora, a los de su domicilio.',
              ],
            },
          ],
        },
      ],
    },
    privacidad: {
      meta: {
        titulo: 'Política de privacidad · Helena Serratosa',
        descripcion: 'Política de privacidad de la web de Helena Serratosa, desarrolladora de apps web a medida para pymes.',
      },
      titulo: 'Política de privacidad',
      enlace: 'Privacidad',
      actualizado: ACTUALIZADO,
      introduccion: [
        'Esta política explica cómo se tratan los datos personales que llegan a través de esta web, conforme al Reglamento (UE) 2016/679 (RGPD) y a la Ley Orgánica 3/2018 de protección de datos (LOPDGDD).',
      ],
      apartados: [
        {
          id: 'responsable',
          titulo: 'Responsable del tratamiento',
          bloques: [{ tipo: 'datos', filas: filasTitular('Responsable') }],
        },
        {
          id: 'datos',
          titulo: 'Qué datos se tratan',
          bloques: [
            {
              tipo: 'parrafo',
              texto: [
                'La web no tiene formularios, no pide registrarse y no usa cookies ni analítica. Solo se tratan los datos que tú decides enviar al escribir al correo de contacto: normalmente tu nombre, tu dirección de correo y lo que cuentes en el mensaje.',
              ],
            },
            {
              tipo: 'parrafo',
              texto: [
                'Te pido que no envíes datos especialmente protegidos, como los de salud, ni datos de otras personas sin su permiso.',
              ],
            },
          ],
        },
        {
          id: 'finalidad',
          titulo: 'Para qué se usan',
          bloques: [
            {
              tipo: 'lista',
              elementos: [
                ['Responder a tu consulta o a tu solicitud de presupuesto.'],
                ['Si se acuerda un encargo, gestionar la relación profesional: comunicación, presupuestos y facturación.'],
              ],
            },
            {
              tipo: 'parrafo',
              texto: [
                'No se toman decisiones automatizadas, no se elaboran perfiles y los datos no se usan para enviar publicidad.',
              ],
            },
          ],
        },
        {
          id: 'base-legal',
          titulo: 'Base legal',
          bloques: [
            {
              tipo: 'lista',
              elementos: [
                [
                  'Tu consenti­miento, que das al escribir por iniciativa propia (art. 6.1.a del RGPD). Puedes retirarlo cuando quieras, sin que afecte a lo tratado antes.',
                ],
                [
                  'La aplicación de medidas precon­trac­tuales a petición tuya, como preparar un presupuesto, y, si hay encargo, la ejecución del contrato (art. 6.1.b del RGPD).',
                ],
                ['El cumplimiento de obligaciones legales, como las fiscales, si hay facturación (art. 6.1.c del RGPD).'],
              ],
            },
          ],
        },
        {
          id: 'conservacion',
          titulo: 'Cuánto tiempo se conservan',
          bloques: [
            {
              tipo: 'parrafo',
              texto: [
                'Los datos se conservan mientras dure la conversación o la relación profesional. Después se guardan bloqueados durante los plazos que marca la ley para atender posibles responsa­bili­dades, como los fiscales, y pasados esos plazos se eliminan. Si la conversación no llega a ningún encargo, el correo se borra cuando deja de ser necesario.',
              ],
            },
          ],
        },
        {
          id: 'destinatarios',
          titulo: 'Destinatarios',
          bloques: [
            {
              tipo: 'parrafo',
              texto: [
                'Los datos no se ceden a terceros, salvo obligación legal; por ejemplo, a la Agencia Tributaria o a jueces y tribunales.',
              ],
            },
          ],
        },
        {
          id: 'proveedores',
          titulo: 'Proveedores y transfe­rencias interna­cionales',
          bloques: [
            {
              tipo: 'parrafo',
              texto: ['La web y el correo funcionan con dos proveedores que actúan como encargados del tratamiento:'],
            },
            {
              tipo: 'lista',
              elementos: [
                [
                  'Cloudflare aloja la web (Cloudflare Pages). Al visitarla, puede tratar datos técnicos de la conexión, como la dirección IP, para servirla y protegerla frente a ataques. Esta web no recibe esos datos ni los usa para analítica.',
                ],
                ['Google presta el servicio de correo (Gmail) con el que se reciben y responden los mensajes.'],
              ],
            },
            {
              tipo: 'parrafo',
              texto: [
                'Los dos pueden tratar datos fuera del Espacio Económico Europeo, sobre todo en Estados Unidos. Esas transfe­rencias se amparan en el Marco de Privacidad de Datos UE‑EE. UU., al que ambos están adheridos, y en las cláusulas contractuales tipo aprobadas por la Comisión Europea.',
              ],
            },
          ],
        },
        {
          id: 'derechos',
          titulo: 'Tus derechos',
          bloques: [
            { tipo: 'parrafo', texto: ['Puedes ejercer en cualquier momento estos derechos sobre tus datos:'] },
            {
              tipo: 'lista',
              elementos: [
                ['Acceso: saber qué datos tuyos se tratan.'],
                ['Rectificación: corregir los que sean inexactos.'],
                ['Supresión: pedir que se borren.'],
                ['Oposición: oponerte a que se traten.'],
                ['Limitación: pedir que solo se conserven, sin tratarlos, en los casos que prevé la ley.'],
                ['Portabilidad: recibirlos en un formato de uso común.'],
              ],
            },
            {
              tipo: 'parrafo',
              texto: [
                'Para ejercerlos, escribe a ',
                correo,
                ' e indica qué derecho quieres ejercer. Si hay dudas sobre tu identidad, se te podrá pedir que la acredites. Recibirás respuesta en un plazo máximo de un mes.',
              ],
            },
          ],
        },
        {
          id: 'reclamaciones',
          titulo: 'Recla­maciones',
          bloques: [
            {
              tipo: 'parrafo',
              texto: [
                'Si crees que tus datos no se han tratado bien, puedes presentar una reclamación ante la Agencia Española de Protección de Datos (',
                { texto: 'www.aepd.es', url: 'https://www.aepd.es', externo: true },
                ').',
              ],
            },
          ],
        },
      ],
    },
    cookies: {
      meta: {
        titulo: 'Política de cookies · Helena Serratosa',
        descripcion: 'Política de cookies de la web de Helena Serratosa, desarrolladora de apps web a medida para pymes.',
      },
      titulo: 'Política de cookies',
      enlace: 'Cookies',
      actualizado: ACTUALIZADO,
      apartados: [
        {
          id: 'que-son',
          titulo: 'Qué son las cookies',
          bloques: [
            {
              tipo: 'parrafo',
              texto: [
                'Las cookies son pequeños archivos que una web guarda en tu navegador para recordar información entre visitas, como una sesión iniciada o tus preferencias, o para medir cómo se usa.',
              ],
            },
          ],
        },
        {
          id: 'esta-web',
          titulo: 'Esta web no usa cookies',
          bloques: [
            {
              tipo: 'parrafo',
              texto: [
                'Esta web no instala cookies propias ni de terceros. Tampoco usa herramientas de analítica, publicidad ni seguimiento, ni guarda nada en tu navegador por otros medios, como el almace­namiento local.',
              ],
            },
            {
              tipo: 'parrafo',
              texto: ['Por eso no verás ningún aviso de cookies: no hay nada que aceptar ni rechazar.'],
            },
          ],
        },
        {
          id: 'otras-webs',
          titulo: 'Enlaces a otras webs',
          bloques: [
            {
              tipo: 'parrafo',
              texto: [
                'Si sigues un enlace a otra web, como LinkedIn, GitHub o las webs de demostración, esa web puede usar sus propias cookies. Consulta su política de cookies.',
              ],
            },
          ],
        },
        {
          id: 'cambios',
          titulo: 'Cambios en esta política',
          bloques: [
            {
              tipo: 'parrafo',
              texto: [
                'Si algún día la web empieza a usar cookies o tecnologías parecidas, se actualizará esta política y se pedirá tu consenti­miento antes de instalarlas.',
              ],
            },
            { tipo: 'parrafo', texto: ['Para cualquier duda, escribe a ', correo, '.'] },
          ],
        },
      ],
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
