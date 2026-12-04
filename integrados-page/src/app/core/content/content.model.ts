/**
 * Tipos del contenido del sitio.
 *
 * Regla del proyecto: ningún dato del negocio se inventa. Lo que falta confirmar
 * se declara como `Pendiente` y se pinta como marcador amarillo `[ASÍ]`, para que
 * se vea en la página y no se publique por descuido.
 */

/** Dato que falta confirmar con la clienta. `etiqueta` es el texto del marcador. */
export interface Pendiente {
  readonly pendiente: string;
}

/** Un valor confirmado o un marcador de pendiente. */
export type Dato<T = string> = T | Pendiente;

export function pendiente(etiqueta: string): Pendiente {
  return { pendiente: etiqueta };
}

export function esPendiente(valor: unknown): valor is Pendiente {
  return typeof valor === 'object' && valor !== null && 'pendiente' in valor;
}

/** Texto del marcador si el dato está pendiente; `null` si ya está confirmado. */
export function etiquetaPendiente(valor: Dato<unknown>): string | null {
  return esPendiente(valor) ? valor.pendiente : null;
}

/** De dónde sale un dato y cuándo se revisó. Toda cifra publicada lo lleva a la vista. */
export interface Fuente {
  readonly origen: string;
  /** Fecha de revisión en formato ISO (AAAA-MM-DD). */
  readonly fecha: string;
}

export interface Cifra {
  /** Lo que se muestra grande, por ejemplo "+170". */
  readonly valor: string;
  readonly texto: string;
  readonly fuente?: Fuente;
}

export interface Imagen {
  /** Ruta servida desde `public/`, sin la barra inicial. */
  readonly src: string;
  readonly alt: string;
  readonly ancho: number;
  readonly alto: number;
}

/** Lugar de la página desde donde se escribe. Cada uno lleva su propio mensaje de WhatsApp. */
export type OrigenWhatsApp =
  'menu' | 'portada' | 'curso' | 'domicilio' | 'preguntas' | 'contacto' | 'barra' | 'pie';

/** Identificador de cada sección; también es el `id` del ancla en la página. */
export type SeccionId =
  'curso' | 'como-trabajo' | 'teacher-fati' | 'graduados' | 'domicilio' | 'preguntas' | 'contacto';

export interface EnlaceMenu {
  readonly seccion: SeccionId;
  readonly texto: string;
}

export interface Marca {
  readonly nombre: string;
  readonly lema: string;
  readonly instructora: string;
  readonly apodo: string;
  readonly instagram: { readonly usuario: string; readonly url: string };
}

export interface Sitio {
  /** Dominio sin protocolo. Se usa en canonical, Open Graph y sitemap. */
  readonly dominio: Dato;
  readonly titulo: string;
  readonly descripcion: string;
  readonly idioma: string;
}

export interface Contacto {
  readonly whatsapp: {
    /** Solo dígitos con código de país, como lo pide wa.me. */
    readonly numero: string;
    /** Como se lee en pantalla. */
    readonly visible: string;
    readonly titular: string;
  };
  readonly instagramPersonal: { readonly usuario: string; readonly url: string };
  readonly zona: string;
}

export interface Llamado {
  /** Verbo único del botón principal en toda la página. */
  readonly principal: string;
  readonly mensajes: Readonly<Record<OrigenWhatsApp, string>>;
}

export interface Precio {
  /** Monto en colones enteros (₡ no usa decimales en la práctica). */
  readonly colones: number;
  readonly detalle: string;
}

/** Órdenes que el cocker sabe hacer en «Lo que aprende tu perro». */
export type ComandoCocker = 'mirame' | 'caminata' | 'sentado' | 'echado' | 'quieto' | 'venga';

/** Un tema del curso. Si es una orden, el cocker la hace al tocarla y contesta con `respuesta`. */
export interface TemaCurso {
  readonly texto: string;
  readonly comando?: { readonly id: ComandoCocker; readonly respuesta: string };
}

export interface CursoGrupal {
  readonly titulo: string;
  readonly nombre: string;
  readonly inicio: { readonly fecha: string; readonly texto: string };
  readonly horario: string;
  readonly duracion: string;
  readonly lugar: string;
  readonly precios: readonly Precio[];
  readonly reserva: { readonly porcentaje: number; readonly colones: number };
  readonly grupo: string;
  readonly cupos: number;
  readonly requisito: string;
  /** Requisito de conducta; `nota` dice qué pasa con los perros que no lo cumplen. */
  readonly requisitoConducta: { readonly texto: string; readonly nota: string };
  readonly edades: string;
  readonly aprende: readonly TemaCurso[];
  /** Indicación para probar las órdenes con el cocker. */
  readonly aprendeAyuda: string;
  readonly cierre: string;
  /** Paso «Preparate para la primera clase»: aviso de materiales y texto del botón que lleva a su sección. */
  readonly materiales: { readonly texto: string; readonly boton: string };
}

export interface ComoTrabajo {
  readonly titulo: string;
  readonly titular: string;
  readonly manifiesto: string;
  /** Frase de Fátima; `resalte` es el final que se subraya en amarillo. */
  readonly cita: { readonly texto: string; readonly resalte: string };
  readonly pilares: readonly {
    readonly titulo: string;
    readonly texto: string;
    readonly icono: 'corazon' | 'huella' | 'pelota' | 'estrella' | 'hueso';
  }[];
  /** Misión y visión oficiales. Cada frase se lee «La <resalte> <texto>». */
  readonly proposito: {
    readonly titulo: string;
    readonly frases: readonly {
      readonly resalte: string;
      readonly texto: string;
      readonly icono: 'corazon' | 'huella' | 'pelota' | 'estrella' | 'hueso';
    }[];
  };
}

/** Foto de polaroid: la imagen y el texto escrito abajo. */
export interface Foto extends Imagen {
  readonly pie: string;
}

/** Titular con un final resaltado, como «comprendidos.» en Cómo trabajo. */
export interface Titular {
  readonly texto: string;
  readonly resalte: string;
}

export interface MomentoHistoria {
  /** Cuándo pasó, en pocas letras: «2019», «De niña». */
  readonly cuando: string;
  readonly titulo: string;
  readonly texto: string;
  /** Foto chica pegada al momento. */
  readonly foto?: Foto;
}

export interface TeacherFati {
  readonly titulo: string;
  readonly saludo: Titular;
  readonly bajada: string;
  readonly foto: Foto;
  /** Su historia en orden; después se agregan la certificación y su presente (el momento destacado). */
  readonly historia: readonly MomentoHistoria[];
  /** Lo que hace hoy: cierra la línea de tiempo, después de la certificación. */
  readonly presente: Omit<MomentoHistoria, 'foto'>;
  readonly cierre: string;
  readonly certificacion: {
    readonly cuando: string;
    readonly curso: string;
    readonly entidad: string;
    readonly detalle: string;
    readonly respaldo: string;
    readonly imagen: Foto;
  };
  readonly distintivos: readonly string[];
}

export interface CasoGraduado {
  readonly perro: string;
  readonly descripcion: string;
}

/** Reseña real de una familia. La cita se arma con un fragmento resaltado en el medio. */
export interface Resena {
  readonly antes: string;
  readonly resalte: string;
  readonly despues: string;
  /** Quién la escribió, tal como se presenta en la tarjeta. */
  readonly firma: string;
  readonly detalle?: string;
}

export interface Graduados {
  readonly titulo: string;
  readonly titular: Titular;
  readonly bajada: string;
  readonly cifras: readonly Cifra[];
  /** Cuatro fotos, en el orden del álbum del libro 1: apaisada, retrato, cuadrada, familia. */
  readonly album: readonly [Foto, Foto, Foto, Foto];
  readonly casos: readonly CasoGraduado[];
  readonly resenas: {
    readonly titulo: string;
    readonly resalte: string;
    readonly lista: readonly Resena[];
  };
  readonly permisoImagenes?: Dato;
}

/** Una pechera de la guía aprobada (sección Materiales). */
export interface Pechera {
  /** Letra que da forma a la pechera: también elige su dibujo. */
  readonly forma: 'H' | 'Y';
  readonly nombre: string;
  readonly beneficios: readonly string[];
  /** Recomendación destacada, si la hay. */
  readonly nota?: string;
  /** El ejemplo más común: modelos y marca. */
  readonly ejemplo: { readonly modelos: string; readonly marca: string };
  /** Tiendas donde se consigue. */
  readonly tiendas: readonly string[];
}

/** Materiales del curso: guía rápida de las pecheras aprobadas y por qué. */
export interface Materiales {
  readonly titulo: string;
  readonly titular: string;
  readonly bajada: string;
  readonly pecheras: readonly Pechera[];
  readonly cierre: { readonly titulo: string; readonly texto: string; readonly firma: string };
}

export interface Domicilio {
  readonly titulo: string;
  readonly descripcion: string;
  readonly incluye: readonly string[];
  readonly zona: Dato;
  readonly boton: string;
}

export interface Pregunta {
  readonly pregunta: string;
  readonly respuesta: string;
}

export interface Preguntas {
  readonly titulo: string;
  readonly titular: Titular;
  readonly lista: readonly Pregunta[];
  /** Tarjeta para quien no encontró su respuesta en la lista. */
  readonly duda: {
    readonly titulo: string;
    readonly texto: string;
    readonly boton: string;
  };
}

export interface ContenidoContacto {
  readonly titulo: string;
  readonly titular: Titular;
  readonly texto: string;
  /** Título de la tarjeta con los datos de contacto. */
  readonly datos: string;
}

export interface ContenidoPie {
  /** Título de los enlaces a las secciones (distinto de «Secciones» del menú, para no repetir el nombre). */
  readonly enlaces: string;
  /** Título de los medios de contacto. */
  readonly medios: string;
  /** Año del aviso de derechos. Va fijo para que el HTML prerenderizado no dependa del reloj. */
  readonly anio: string;
  readonly lugar: string;
}

export interface Portada {
  /** Etiqueta corta sobre el titular. */
  readonly ceja: string;
  /** La última palabra se muestra gigante. */
  readonly titular: string;
  readonly bajada: string;
  /** Sello giratorio de la escena: texto del anillo y descripción para lectores de pantalla. */
  readonly sello: {
    readonly anillo: string;
    readonly descripcion: string;
  };
}

export interface SiteContent {
  readonly sitio: Sitio;
  readonly marca: Marca;
  readonly contacto: Contacto;
  readonly llamado: Llamado;
  readonly menu: readonly EnlaceMenu[];
  readonly portada: Portada;
  readonly curso: CursoGrupal;
  readonly materiales: Materiales;
  readonly comoTrabajo: ComoTrabajo;
  readonly teacherFati: TeacherFati;
  readonly graduados: Graduados;
  readonly domicilio: Domicilio;
  readonly preguntas: Preguntas;
  readonly contactoSeccion: ContenidoContacto;
  readonly pie: ContenidoPie;
}
