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
    instagramPersonal: {
      usuario: '@fati_chahud',
      url: 'https://www.instagram.com/fati_chahud/',
    },
    zona: 'GAM',
  },

  llamado: {
    principal: 'Reservá tu campo',
    // Un mensaje distinto por botón, para saber desde dónde escriben. Por validar con Fátima.
    mensajes: {
      menu: '¡Hola, Fati! Vi la web de IntegraDogs y quiero reservar un campo en el curso grupal.',
      portada:
        '¡Hola, Fati! Vengo de la pagina web de IntegraDogs y quisiera obtener más información sobre el adiestramiento canino.',
      curso:
        '¡Hola, Fati! Leí los detalles del curso grupal en Tres Ríos y quiero reservar el campo de mi perro. ¿Cómo hago la reserva del 50 %?',
      domicilio:
        '¡Hola, Fati! Me interesa un programa a domicilio para mi perro. ¿Me contás cómo funciona?',
      preguntas: '¡Hola, Fati! Tengo una consulta sobre el curso grupal que no encontré en la web:',
      contacto: '¡Hola, Fati! Quiero reservar un campo en el curso grupal. Mi perro se llama:',
      barra: '¡Hola, Fati! Quiero reservar un campo en el curso grupal.',
      pie: '¡Hola, Fati! Vi la web de IntegraDogs y quiero más información.',
    },
  },

  portada: {
    ceja: 'Curso grupal · Inicia el sábado 9 de enero',
    titular: 'Educar desde el vínculo.',
    bajada:
      'Educación canina consciente y respetuosa, enfocada en fortalecer el vínculo entre humanos y perros mediante el respeto, la empatía y la comunicación positiva.',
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
    nombre: 'Entrenamiento Básico Canino Grupal',
    inicio: { fecha: '2027-01-09', texto: 'Sábado 9 de enero de 2027' },
    horario: 'Sábados de 8:30 a 10:00 a. m.',
    duracion: '6 semanas, una clase semanal de 1 h 30 min',
    lugar: 'GAM',
    precios: [
      { colones: 70_000, detalle: 'por perro' },
      { colones: 132_000, detalle: 'por 2 perros del mismo hogar' },
    ],
    reserva: { porcentaje: 50, colones: 35_000 },
    grupo: 'Grupos de 8 a 10 perros',
    cupos: 10,
    requisito: 'Tener al menos la tercera vacuna  y estar al día con la desparasitación',
    requisitoConducta: {
      texto: 'Para perros sin problemas de agresividad',
      nota: 'Los perritos con problemas de agresividad los trabajamos individualmente, por su seguridad y la de los demás.',
    },
    edades: 'Seis semanas de clases en Tres Ríos, para perros de todas las edades',
    // C-08: las seis órdenes son botones; el cocker las hace y contesta en su bocadillo
    aprende: [
      { texto: 'Mírame', comando: { id: 'mirame', respuesta: '¡Te estoy mirando!' } },
      { texto: 'Caminata con correa', comando: { id: 'caminata', respuesta: '¡A pasear juntos!' } },
      { texto: 'Sentado', comando: { id: 'sentado', respuesta: '¡Sentadito!' } },
      { texto: 'Echado', comando: { id: 'echado', respuesta: '¡Echadito y tranquilo!' } },
      { texto: 'Quieto', comando: { id: 'quieto', respuesta: 'Quieto… quieto… ¡listo!' } },
      { texto: 'Venga', comando: { id: 'venga', respuesta: '¡Ya voy!' } },
      { texto: 'Propiocepción' },
      { texto: 'Problemas sencillos de comportamiento' },
      { texto: 'Socialización adecuada' },
      { texto: 'Tips de educación' },
    ],
    aprendeAyuda: 'Tocá una orden y mirá cómo responde.',
    cierre: 'Graduación con certificado y una estrella para cada estudiante.',
    // C-06: el botón lleva a la sección Materiales (#materiales), que va justo después del curso.
    materiales: {
      texto: 'Revisá que tengas todos los materiales necesarios para el curso',
      boton: 'Ver materiales',
    },
  },

  // C-06: guía de pecheras aprobadas, con el texto de las láminas de Fátima.
  materiales: {
    titulo: 'Materiales',
    titular: 'Guía rápida de las pecheras aprobadas',
    bajada: 'Y una rápida explicación de por qué son nuestras favoritas.',
    pecheras: [
      {
        forma: 'H',
        nombre: 'Pecheras en H',
        beneficios: [
          'Distribuyen bien la presión.',
          'Permiten que los perros tengan un rango de movimiento sumamente amplio.',
          'Cuentan con múltiples puntos de ajuste, por lo que se adaptan perfectamente a diferentes razas y etapas de crecimiento.',
        ],
        nota: '¡Es la que más recomendamos para los cachorritos!',
        ejemplo: { modelos: 'Arnés en H', marca: 'Zeedog' },
        tiendas: ['Doghood', 'Perro Caffé', 'La Vete'],
      },
      {
        forma: 'Y',
        nombre: 'Pecheras en Y',
        beneficios: [
          'No ejercen presión directa sobre el cuello, por lo que evitan problemas respiratorios o daños en las cervicales.',
          'También permiten un rango de movilidad amplio.',
          'Muchas cuentan con un aro antijalones, el cual redirige el movimiento de los perros. (En clases te enseñamos a aprovecharla al máximo).',
        ],
        ejemplo: { modelos: 'Front Range, Hi & Light y Front Range Flex', marca: 'Ruffwear' },
        tiendas: ['Perro Caffé', 'Animal Friend Costa Rica (Ruffwear Costa Rica)', 'La Vete'],
      },
    ],
    cierre: {
      titulo: 'En Integradogs siempre nos preocupamos por el bienestar de tu perrito',
      texto: 'Es por esto que establecemos reglas que vayan en función de la comodidad y el disfrute de tu peludito/a.',
      firma: 'Queremos que cada dupla disfrute al máximo nuestras clases',
    },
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
    // Texto oficial de Fátima (lámina «Misión y visión»), tal cual
    proposito: {
      titulo: 'Misión y visión',
      frases: [
        {
          resalte: 'misión',
          texto:
            'es llegar cada vez a más hogares para transformar la convivencia entre humanos y perros, fomentando relaciones armoniosas basadas en respeto, comunicación y comprensión.',
          icono: 'huella',
        },
        {
          resalte: 'visión',
          texto:
            'es posicionar a Integradogs como un referente en educación canina, demostrando que no se necesitan métodos extremos ni violencia para lograr una convivencia equilibrada y feliz entre perros y sus tutores.',
          icono: 'estrella',
        },
      ],
    },
  },

  teacherFati: {
    titulo: 'Teacher Fati',
    // Texto adaptado del post de presentación que Fátima escribió (enviado el 2026-11-28), en su voz.
    // Por validar con ella: el recorte y los títulos de cada momento son nuestros.
    saludo: { texto: '¡Hola! Yo soy', resalte: 'Fátima.' },
    bajada:
      'La cara detrás de IntegraDogs. Desde muy pequeña tengo un amor inmenso por los animales, especialmente los perritos: para mí, de las cosas más perfectas que existen en el mundo.',
    // Foto de relleno (real, no oficial). Se cambia cuando Fátima mande las oficiales.
    foto: {
      src: 'img/fotos/fatima.webp',
      alt: 'Fátima sonriendo, agachada en un jardín con su certificado en la mano, junto a Cory, su cocker',
      ancho: 900,
      alto: 900,
      pie: 'Teacher Fati y Cory',
    },
    historia: [
      {
        cuando: 'De niña',
        titulo: 'Reina, mi primer amor perruno',
        texto:
          'Vivió con nosotros 15 años y fue una de las razones por las que empezó mi amor tan grande por los animales.',
        foto: {
          src: 'img/fotos/fatima-nina-reina.webp',
          alt: 'Fátima de niña, sonriendo, con Reina de cachorrita en brazos',
          ancho: 600,
          alto: 600,
          pie: 'Mini Fátima y Reina',
        },
      },
      {
        cuando: '2019',
        titulo: 'Paseos gratis para mi comunidad',
        texto:
          'Por un proyecto de ayuda social del colegio ofrecí paseos de perros sin costo. Así me sumergí en su mundo y empecé a aprender por mi cuenta: estudiando su comportamiento, viendo videos y leyendo mucho.',
      },
      {
        cuando: 'Después',
        titulo: 'Llegó Cory',
        texto:
          'Por ella decidí estudiar adiestramiento canino de manera formal. Aprendimos muchísimo juntas.',
      },
      // T-01, pedido de Fátima en la reunión de diciembre de 2026. Datos del certificado de EducaDogs.
      {
        cuando: '2023',
        titulo: 'Técnico Básico en Entrenamiento Canino',
        texto:
          'Mi primera formación formal, con EducaDogs Entrenamiento Canino en Heredia, Costa Rica: teoría virtual y práctica presencial.',
      },
    ],
    cierre:
      'Gracias a todos los que forman parte de esta comunidad. ¡No podemos esperar para seguir creciendo juntos!',
    certificacion: {
      cuando: '2025',
      curso: 'Instructor Canino',
      entidad: 'AAS DISCAN (Associació d’Acció Social Discan, Barcelona)',
      detalle: '150 horas en 2025, con calificación APTA.',
      respaldo:
        'DISCAN es Full Member de Dog Training International (DTI) y está acreditada por la Generalitat de Catalunya.',
      // Relleno: es la publicación de Instagram que anuncia el certificado. Falta el certificado en alta.
      imagen: {
        src: 'img/fotos/certificacion-discan.webp',
        alt: 'Certificado de AAS DISCAN a nombre de Fátima Chahud Wadsworth por el curso de Instructor Canino',
        ancho: 900,
        alto: 1125,
        pie: 'Certificada por DISCAN',
      },
    },
    // Pedido de Fátima en la reunión de diciembre de 2026.
    presente: {
      cuando: 'Hoy',
      titulo: 'Estudio Medicina Veterinaria',
      texto:
        'Soy estudiante de Medicina Veterinaria en la Escuela de Medicina y Cirugía Veterinaria San Francisco de Asís. Muchos comportamientos de los perritos se relacionan con problemas de salud. Y tratamos de integrar ambos mundos: la educación y la salud.',
    },
    distintivos: ['Women Owned Business', 'Modificación conductual'],
  },

  graduados: {
    titulo: 'Graduados',
    // Titular del capítulo de fotografía del libro de marca 1 (ya aprobado).
    titular: { texto: 'Perros felices, familias', resalte: 'orgullosas.' },
    bajada:
      'Cada curso termina con certificado y celebración. Porque tus logros también son nuestros. Estas son algunas de las historias de nuestros alumnitos.',
    cifras: [
      {
        valor: '+170',
        texto: 'estudiantes graduados',
        fuente: INSTAGRAM_2026_11_27,
      },
      {
        valor: '+125',
        texto: 'perros y familias acompañados',
      },
    ],
    // Las 2 primeras las envió la clienta; las otras 2 son del álbum del libro de marca 1 (Instagram).
    album: [
      {
        src: 'img/fotos/graduada-ovejero-abrazo.webp',
        alt: 'Tutora agachada en el césped abrazando y besando a su pastor australiano',
        ancho: 1200,
        alto: 800,
        pie: 'El logro se celebra',
      },
      {
        src: 'img/fotos/graduada-boyero-certificado.webp',
        alt: 'Vanille, una boyero australiano con bandana, sentada bajo su certificado de obediencia grupal básica',
        ancho: 900,
        alto: 1350,
        pie: 'Nuestros Embajadogs',
      },
      {
        src: 'img/fotos/graduada-westie-certificado.webp',
        alt: 'Tutora abrazando a su westie con el certificado en la mano',
        ancho: 900,
        alto: 900,
        pie: 'Con cariño',
      },
      {
        src: 'img/fotos/graduados-golden.webp',
        alt: 'Familia agachada junto a su golden graduado en el césped',
        ancho: 900,
        alto: 900,
        pie: 'Toda la familia aprende',
      },
    ],
    // Casos publicados por la marca en Instagram. Sin fotos propias todavía.
    casos: [
      {
        perro: 'Kay',
        descripcion: 'Cruce de boyero australiano, reactiva a motos, carros y perros.',
      },
      {
        perro: 'Taquito',
        descripcion:
          'De sumamente tímido, con mucho miedo y cero obediencia, a uno de los mejores promedios en 6 semanas.',
      },
      {
        perro: 'Toby',
        descripcion: 'Trabajo de reactividad.',
      },
      {
        perro: 'Simón',
        descripcion: 'Cachorro de 3 meses con miedo a otros perros.',
      },
    ],
    // Reseñas publicadas por la marca en sus historias destacadas de Instagram (junio).
    // Recortadas para la web sin cambiar lo que dicen.
    resenas: {
      titulo: 'Reseñas que nos alegran el',
      resalte: 'corazón',
      lista: [
        {
          antes:
            'Te queríamos agradecer por la paciencia y el cariño que le pones a lo que haces. El curso básico grupal nos vino increíble al gordito y a nosotros como sus papás. ',
          resalte: 'Hasta la fecha seguimos poniendo en práctica lo que nos enseñaste.',
          despues: ' ¡Gracias por querer tanto a tu «modelo estrella»!',
          firma: 'Los papás del gordito',
          detalle: 'Curso básico grupal',
        },
        {
          antes:
            'Ha sido muy gratificante ver el avance de Enzo en estos meses. Más allá del cambio de comportamiento, ',
          resalte: 'es la confianza y seguridad que tiene de acercarse a otros perritos.',
          despues:
            ' Se siente un ambiente muy lindo en las clases, tanto para los perris como para los humanos.',
          firma: 'Familia de Enzo',
        },
        {
          antes:
            'Estamos muy contentos con el avance de Ayara. Fueron pasitos cortos, porque ella es un caso especial, pero ',
          resalte: 'verla jugando con otros perros y conviviendo con otras personas',
          despues: ' nos hizo muy felices. Esperamos participar en otros cursos para que siga avanzando.',
          firma: 'Familia de Ayara',
        },
      ],
    },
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
    zona: 'GAM',
    boton: 'Consultá el programa a domicilio',
  },

  preguntas: {
    titulo: 'Preguntas',
    titular: { texto: 'Lo que más me', resalte: 'preguntan.' },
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
    duda: {
      titulo: '¿Te quedó otra duda?',
      texto: 'Escribime y te respondo por WhatsApp.',
      boton: 'Preguntale a Fati',
    },
  },

  contactoSeccion: {
    titulo: 'Contacto',
    // Del libro 1, que lo pone como ejemplo de la voz de la marca. Por validar.
    titular: { texto: '¡Escribime y te', resalte: 'cuento todo!' },
    texto: 'Reservá el campo de tu perro o contame qué necesita. Te respondo por WhatsApp.',
    datos: 'Dónde encontrarme',
  },

  // Títulos del pie: nuestros, por validar.
  pie: {
    enlaces: 'En esta página',
    medios: 'Escribime',
    anio: '2026',
    lugar: 'Tres Ríos, Costa Rica',
  },
};
