import { Fuente, SiteContent, pendiente } from './content.model';

/**
 * Contenido del sitio: única fuente de verdad para textos y datos del negocio.
 *
 * Orígenes:
 * - Instagram @integradogs_cr, revisado el 27-11-2026 (fase1-recursos/BRAND-KIT.md).
 * - Tarjeta oficial y BrandBoard de noviembre de 2026 (libro-de-marca-2/, tabla "En la web").
 *
 * Todo `pendiente(...)` se ve en la página como marcador amarillo. Antes de publicar,
 * cada uno se confirma con Fátima o se quita.
 */

const INSTAGRAM_2026_11_27: Fuente = {
  origen: 'Instagram @integradogs_cr',
  fecha: '2026-11-27',
};

const FLYER_CURSO_ENE_2027: Fuente = {
  origen: 'Flyer fijado del curso grupal en Instagram @integradogs_cr',
  fecha: '2026-11-27',
};

export const SITE_CONTENT: SiteContent = {
  sitio: {
    dominio: pendiente('DOMINIO-PENDIENTE'),
    titulo: 'IntegraDogs · Educación canina respetuosa en Costa Rica',
    descripcion:
      'Curso grupal de obediencia básica en Tres Ríos y programas a domicilio con Teacher Fati. Educación canina respetuosa y libre de crueldad.',
    idioma: 'es-CR',
  },

  marca: {
    // Por validar: la marca también escribe "Integradogs".
    nombre: 'IntegraDogs',
    lema: 'Educar desde el vínculo.',
    instructora: 'Fátima Chahud Wadsworth',
    apodo: 'Teacher Fati',
    instagram: {
      usuario: '@integradogs_cr',
      url: 'https://www.instagram.com/integradogs_cr/',
    },
  },

  contacto: {
    whatsapp: {
      numero: '50671849174',
      visible: '+506 7184-9174',
      titular: 'Fátima Chahud',
    },
    correo: pendiente('[CORREO]'),
    instagramPersonal: {
      usuario: '@fati_chahud',
      url: 'https://www.instagram.com/fati_chahud/',
    },
    zona: 'Tres Ríos, zona este de San José y Cartago',
    horarioAtencion: pendiente('[HORARIO DE ATENCIÓN]'),
  },

  llamado: {
    principal: 'Reservá tu campo',
    // Un mensaje distinto por botón, para saber desde dónde escriben. Por validar con Fátima.
    mensajes: {
      menu: '¡Hola, Fati! Vi la web de IntegraDogs y quiero reservar un campo en el curso grupal.',
      portada:
        '¡Hola, Fati! Quiero reservar un campo para mi perro en el curso grupal que inicia el 9 de enero.',
      curso:
        '¡Hola, Fati! Leí los detalles del curso grupal en Tres Ríos y quiero reservar el campo de mi perro. ¿Cómo hago la reserva del 50 %?',
      domicilio:
        '¡Hola, Fati! Me interesa un programa a domicilio para mi perro. ¿Me contás cómo funciona?',
      preguntas: '¡Hola, Fati! Tengo una consulta sobre el curso grupal que no encontré en la web:',
      contacto: '¡Hola, Fati! Quiero reservar un campo en el curso grupal. Mi perro se llama:',
      barra: '¡Hola, Fati! Quiero reservar un campo en el curso grupal.',
    },
  },

  portada: {
    ceja: 'Curso grupal · Inicia el sábado 9 de enero',
    titular: 'Educar desde el vínculo.',
    bajada:
      'Educación canina respetuosa y libre de crueldad. Seis semanas de clases en Tres Ríos, para perros de todas las edades.',
    // Sale de teacherFati.certificacion. El libro 1 decía también «Dog Training International», pero el
    // certificado es de DISCAN (miembro de DTI), así que el sello solo nombra a DISCAN. Por validar.
    sello: {
      anillo: 'INSTRUCTORA CANINA • CERTIFICADA • AAS DISCAN •',
      descripcion: 'Instructora canina certificada por AAS DISCAN. Conocé a Teacher Fati',
    },
  },

  menu: [
    { seccion: 'curso', texto: 'Curso grupal' },
    { seccion: 'como-trabajo', texto: 'Cómo trabajo' },
    { seccion: 'teacher-fati', texto: 'Teacher Fati' },
    { seccion: 'graduados', texto: 'Graduados' },
    { seccion: 'domicilio', texto: 'A domicilio' },
    { seccion: 'preguntas', texto: 'Preguntas' },
  ],

  curso: {
    titulo: 'Curso grupal',
    nombre: 'Entrenamiento Básico Canino',
    inicio: { fecha: '2027-01-09', texto: 'Sábado 9 de enero de 2027' },
    horario: 'Sábados de 8:30 a 10:00 a. m.',
    duracion: '6 semanas, una clase semanal de 1 h 30 min',
    lugar: 'Residencial Naturaleza del Este, Tres Ríos',
    precios: [
      { colones: 70_000, detalle: 'por perro' },
      { colones: 132_000, detalle: 'por 2 perros del mismo hogar' },
    ],
    reserva: { porcentaje: 50, colones: 35_000 },
    grupo: 'Grupos de 8 a 10 perros',
    cupos: 10,
    requisito: 'Tener al menos la tercera vacuna',
    edades: 'Sin edad máxima: han recibido perros desde los 3 meses hasta los 11 años',
    aprende: [
      'Mírame',
      'Caminata con correa',
      'Sentado',
      'Echado',
      'Quieto',
      'Venga',
      'Propiocepción',
      'Problemas sencillos de comportamiento',
      'Socialización adecuada',
      'Tips de educación',
    ],
    cierre: 'Graduación con certificado y una estrella para cada estudiante.',
    guiaPecheras: pendiente('[ENLACE A LA GUÍA DE PECHERAS APROBADAS]'),
    fuente: FLYER_CURSO_ENE_2027,
  },

  comoTrabajo: {
    titulo: 'Cómo trabajo',
    // Brief: el diferenciador se explica en positivo, sin listas de lo que no se usa y nunca como
    // «educación positiva». Titular y pilares redactados con sus frases (reel de presentación,
    // tarjeta y libro de marca 1). Por validar con Fátima.
    titular: 'No arreglamos perros. Enseñamos a entenderlos.',
    manifiesto:
      'Integradogs nació desde una convicción: educar no debería significar imponer, sino enseñar desde el respeto, la empatía y el vínculo.',
    cita: {
      texto: 'No existen perros que necesiten ser sometidos, existen perros que necesitan ser',
      resalte: 'comprendidos.',
    },
    pilares: [
      {
        titulo: 'Respeto',
        texto: 'Cada perro aprende a su ritmo, con estímulo positivo y herramientas que lo cuidan.',
        icono: 'corazon',
      },
      {
        titulo: 'Vínculo',
        texto: 'La familia aprende a comunicarse con su perro, no solo a darle órdenes.',
        icono: 'huella',
      },
      {
        titulo: 'Transparencia',
        texto:
          'Conocés el proceso, participás en cada clase y te llevás las herramientas para mantener los resultados.',
        icono: 'pelota',
      },
    ],
  },

  teacherFati: {
    titulo: 'Teacher Fati',
    // Candidata: fase1-recursos/imagenes/seleccion-web/fatima-retrato-entrenando.jpg (miniatura de Instagram).
    foto: pendiente('[FOTO DE FÁTIMA EN ALTA RESOLUCIÓN]'),
    presentacion: pendiente('[PRESENTACIÓN DE FÁTIMA EN SUS PALABRAS]'),
    certificacion: {
      curso: 'Instructor Canino',
      entidad: 'AAS DISCAN (Associació d’Acció Social Discan, Barcelona)',
      detalle: '150 horas en 2025, con calificación APTA.',
      respaldo:
        'DISCAN es Full Member de Dog Training International (DTI) y está acreditada por la Generalitat de Catalunya.',
      // Candidata: fase1-recursos/imagenes/seleccion-web/certificacion-discan.jpg.
      imagen: pendiente('[CERTIFICADO DISCAN EN ALTA RESOLUCIÓN]'),
    },
    distintivos: ['Women Owned Business', 'Modificación conductual'],
  },

  graduados: {
    titulo: 'Graduados',
    cifras: [
      {
        valor: '+170',
        texto: 'estudiantes graduados',
        fuente: INSTAGRAM_2026_11_27,
      },
      {
        valor: '+125',
        texto: 'perros y familias acompañados',
        fuente: { origen: 'Reel de presentación de Fátima en Instagram', fecha: '2026-11-27' },
      },
    ],
    // Casos publicados por la marca en Instagram.
    casos: [
      {
        perro: 'Kay',
        descripcion: 'Cruce de boyero australiano, reactiva a motos, carros y perros.',
        foto: pendiente('[FOTO DE KAY CON PERMISO]'),
      },
      {
        perro: 'Taquito',
        descripcion:
          'De sumamente tímido, con mucho miedo y cero obediencia, a uno de los mejores promedios en 6 semanas.',
        foto: pendiente('[FOTO DE TAQUITO CON PERMISO]'),
      },
      {
        perro: 'Toby',
        descripcion: 'Trabajo de reactividad.',
        foto: pendiente('[FOTO DE TOBY CON PERMISO]'),
      },
      {
        perro: 'Simón',
        descripcion: 'Cachorro de 3 meses con miedo a otros perros.',
        foto: pendiente('[FOTO DE SIMÓN CON PERMISO]'),
      },
    ],
    testimonio: pendiente('[TESTIMONIO REAL DE CLIENTE]'),
    permisoImagenes: pendiente('[PERMISO DE IMAGEN DE LAS FAMILIAS]'),
  },

  domicilio: {
    titulo: 'A domicilio',
    descripcion:
      'Te acompaño paso a paso en el proceso educativo de tu perro, desde la comodidad de tu hogar. Fortalecemos el vínculo, corregimos conductas y creamos una convivencia más armoniosa.',
    incluye: [
      'Obediencia básica y avanzada',
      'Corrección de conductas del comportamiento',
      'Modificación conductual: reactividad, miedo y timidez',
    ],
    precio: pendiente('[PRECIO A DOMICILIO]'),
    zona: pendiente('[ZONA DE COBERTURA A DOMICILIO]'),
    boton: 'Consultá el programa a domicilio',
  },

  preguntas: {
    titulo: 'Preguntas',
    // Respuestas de la destacada "Q&A" de Instagram.
    lista: [
      {
        pregunta: '¿Cuánto cuesta el curso?',
        respuesta:
          '₡70.000 por perro o ₡132.000 por dos perros del mismo hogar. Para reservar el campo se pide el 50 % (₡35.000).',
      },
      {
        pregunta: '¿Hay edad mínima o máxima?',
        respuesta:
          'No distinguimos por edad. Solo pedimos que tu perro tenga al menos la tercera vacuna. Hemos recibido perros desde los 3 meses hasta los 11 años.',
      },
      {
        pregunta: '¿Cuándo conviene empezar?',
        respuesta:
          'A cualquier edad pueden aprender. Recomendamos empezar lo antes posible por el periodo de socialización (de los 2 a los 7 u 8 meses), cuando se forma el temperamento.',
      },
      {
        pregunta: '¿Tiene que ser cachorro?',
        respuesta: '¡No! Aceptamos perritos de todas las edades.',
      },
      {
        pregunta: '¿Las clases son grupales o individuales?',
        respuesta:
          'El curso es grupal, con grupos de 8 a 10 perritos. Para trabajo individual están los programas a domicilio.',
      },
      {
        pregunta: 'Mi perro jala mucho la correa, ¿le sirve?',
        respuesta: 'Sí. La caminata con correa es uno de los objetivos del curso.',
      },
    ],
  },

  contactoSeccion: {
    titulo: 'Escribime',
    texto: 'Reservá el campo de tu perro o contame qué necesita. Te respondo por WhatsApp.',
  },
};
