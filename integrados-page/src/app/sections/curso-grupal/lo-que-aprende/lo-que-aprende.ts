import { Component, DestroyRef, ElementRef, computed, inject, signal, viewChild } from '@angular/core';
import { ComandoCocker } from '../../../core/content/content.model';
import { SITE_CONTENT } from '../../../core/content/site-content';

/** Poses del cocker. El reposo es el dibujo oficial sentado. */
type Pose = 'sentado' | 'echado' | 'depie';

/** Pose en la que termina cada orden; las que no figuran se hacen en la pose en que esté. */
const POSE_DE: Partial<Record<ComandoCocker, Pose>> = {
  sentado: 'sentado',
  echado: 'echado',
  caminata: 'depie',
};

/** Un paso de la caminata o el trote, en ms. */
const PASO = 520;
const TROTE = 340;

/**
 * «Lo que aprende tu perro»: los temas del curso y, al lado, el cocker oficial por piezas.
 * Las seis órdenes son botones: el cocker la hace y contesta en su bocadillo.
 *
 * Las poses (sentado, echado, de pie) son estilos según `data-pose`; los gestos usan la
 * Web Animations API. Una orden nueva corta la anterior. Con «Reducir movimiento» el cocker
 * cambia de pose sin animación y solo contesta.
 */
@Component({
  selector: 'app-lo-que-aprende',
  templateUrl: './lo-que-aprende.html',
  styleUrl: './lo-que-aprende.css',
})
export class LoQueAprende {
  /** Las órdenes van como botones; el resto de los temas, como lista simple. */
  protected readonly ordenesCurso = SITE_CONTENT.curso.aprende.flatMap((t) =>
    t.comando ? [{ texto: t.texto, ...t.comando }] : [],
  );
  protected readonly otrosTemas = SITE_CONTENT.curso.aprende.filter((t) => !t.comando);
  protected readonly ayuda = SITE_CONTENT.curso.aprendeAyuda;

  protected readonly pose = signal<Pose>('sentado');
  protected readonly respuesta = signal('');
  /** Lista de cero o una respuesta: así la burbuja se vuelve a crear (y a animar) cuando cambia. */
  protected readonly respuestas = computed(() => (this.respuesta() ? [this.respuesta()] : []));
  protected readonly correa = signal(false);
  /** Durante «Quieto» se cortan la respiración y el parpadeo. */
  protected readonly inmovil = signal(false);

  /** De la argolla del collar hacia arriba a la izquierda, fuera del escenario (la mano de quien pasea). */
  protected readonly correaTrazo = 'M320 660C200 600 40 440-300 300';
  protected readonly destello =
    'M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14Z';
  /** Destellos de «Quieto», alrededor de la cabeza (coordenadas de la cabeza). */
  protected readonly destellos = [
    'translate(90 30) scale(6)',
    'translate(905 40) scale(7.5)',
    'translate(985 400) scale(5.5)',
  ];

  private readonly escena = viewChild.required<ElementRef<SVGSVGElement>>('escena');
  private animaciones: Animation[] = [];
  private relojes: ReturnType<typeof setTimeout>[] = [];

  constructor() {
    inject(DestroyRef).onDestroy(() => this.detener());
  }

  protected ordenar(id: ComandoCocker, respuesta: string): void {
    this.detener();
    this.respuesta.set(respuesta);
    this.correa.set(false);
    this.inmovil.set(false);

    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      this.pose.set(POSE_DE[id] ?? (id === 'venga' ? 'sentado' : this.pose()));
      this.correa.set(id === 'caminata');
      return;
    }
    this.ordenes[id]();
  }

  private readonly ordenes: Record<ComandoCocker, () => void> = {
    mirame: () => this.mirame(),
    caminata: () => this.caminata(),
    sentado: () => this.sentado(),
    echado: () => this.echado(),
    quieto: () => this.quedarseQuieto(),
    venga: () => this.venga(),
  };

  /* ---------- Órdenes ---------- */

  private mirame(): void {
    // Levanta la cabeza hacia quien lo llama, sube las cejas, parpadea dos veces y mueve la oreja
    const t = { duration: 1600, easing: 'ease-in-out' };
    this.animar('.ck-gesto', [
      { transform: 'none' },
      { transform: 'rotate(7deg)', offset: 0.2 },
      { transform: 'rotate(5deg)', offset: 0.75 },
      { transform: 'none' },
    ], t);
    this.animar('.ck-ceja', [
      { transform: 'none' },
      { transform: 'translateY(-16px)', offset: 0.2 },
      { transform: 'translateY(-16px)', offset: 0.75 },
      { transform: 'none' },
    ], t);
    this.animar('.ck-ojo', [
      { transform: 'none', offset: 0.3 },
      { transform: 'scaleY(0.1)', offset: 0.34 },
      { transform: 'none', offset: 0.38 },
      { transform: 'none', offset: 0.5 },
      { transform: 'scaleY(0.1)', offset: 0.54 },
      { transform: 'none', offset: 0.58 },
    ], { duration: 1600 });
    this.animar('.ck-oreja', [
      { transform: 'none' },
      { transform: 'rotate(-7deg)', offset: 0.22 },
      { transform: 'rotate(3deg)', offset: 0.45 },
      { transform: 'rotate(-1deg)', offset: 0.7 },
      { transform: 'none' },
    ], t);
  }

  private sentado(): void {
    if (this.pose() === 'sentado') {
      // Ya está sentado: un saltito en el lugar, sin cambiar de tamaño
      this.saltito(36);
      this.luego(300, () => this.menear());
      return;
    }
    this.luego(this.cambiarPose('sentado'), () => this.menear());
  }

  private echado(): void {
    this.luego(this.cambiarPose('echado'), () => this.menear(3));
  }

  private quedarseQuieto(): void {
    // Se queda inmóvil (sin respirar ni parpadear) mientras aparecen tres destellos; después, premio
    this.inmovil.set(true);
    const destellos = this.escena().nativeElement.querySelectorAll<SVGElement>('.ck-destello');
    destellos.forEach((d, i) =>
      this.animarEl(d, [
        { opacity: 0, transform: 'scale(0) rotate(-90deg)' },
        { opacity: 1, transform: 'none' },
      ], { duration: 420, delay: i * 800, easing: 'cubic-bezier(0.34, 1.9, 0.64, 1)', fill: 'forwards' }),
    );
    this.luego(2700, () => {
      this.inmovil.set(false);
      destellos.forEach((d) =>
        this.animarEl(d, [
          { opacity: 1, transform: 'none' },
          { opacity: 0, transform: 'scale(1.5) rotate(90deg)' },
        ], { duration: 500, easing: 'ease-in', fill: 'forwards' }),
      );
      this.saltito(50);
      this.menear();
    });
  }

  private venga(): void {
    // Se para, trota hacia quien lo llama (el suelo corre bajo sus patas) y se sienta al llegar.
    // No se desplaza: así nunca tiene que volver a su lugar deslizándose.
    this.luego(this.cambiarPose('depie'), () => {
      const pasos = 6;
      this.caminar(TROTE, pasos, 13);
      this.sueloCorre(TROTE, pasos);
      this.luego(TROTE * pasos, () => this.luego(this.cambiarPose('sentado'), () => this.menear()));
    });
  }

  private caminata(): void {
    // Se para, aparece la correa y camina en el lugar mientras el suelo corre
    this.luego(this.cambiarPose('depie'), () => {
      const pasos = 6;
      this.correa.set(true);
      this.animar('.ck-correa__linea', [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], {
        duration: 500,
        easing: 'ease-out',
      });
      this.animar('.ck-correa__brillo', [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: 400, fill: 'backwards' });
      this.caminar(PASO, pasos, 11);
      this.sueloCorre(PASO, pasos);
      this.luego(PASO * pasos, () => this.menear(3));
    });
  }

  /* ---------- Gestos ---------- */

  /**
   * Cambia de pose con un saltito: en lo alto, el cuerpo se cambia de una vez. Devuelve cuánto tarda.
   * Nunca escala: el cocker mide lo mismo en todas las órdenes.
   */
  private cambiarPose(nueva: Pose): number {
    if (this.pose() === nueva) return 0;
    this.animar('.ck-todo', [{ transform: 'none' }, { transform: 'translateY(-40px)' }], {
      duration: 170,
      easing: 'ease-out',
    });
    this.luego(170, () => {
      this.pose.set(nueva);
      this.animar('.ck-todo', [{ transform: 'translateY(-40px)' }, { transform: 'none' }], {
        duration: 260,
        easing: 'cubic-bezier(0.5, 0, 0.75, 0)',
      });
    });
    return 430;
  }

  /** Salta en el lugar y cae; solo se mueve, no cambia de tamaño. */
  private saltito(alto: number): void {
    this.animar('.ck-todo', [
      { transform: 'none' },
      { transform: `translateY(${-alto}px)`, offset: 0.4 },
      { transform: 'none' },
    ], { duration: 420, easing: 'ease-out' });
  }

  /** Patas en diagonal: delantera cercana con trasera lejana y al revés; el cuerpo sube y baja. */
  private caminar(paso: number, pasos: number, grados: number): void {
    const vaiven = (g: number) =>
      ['none', `rotate(${g}deg)`, 'none', `rotate(${-g}deg)`, 'none'].map((transform) => ({ transform }));
    const t = { duration: paso * 2, iterations: pasos / 2 };
    this.animar('.ck-pata--dc, .ck-pata--tl', vaiven(grados), t);
    this.animar('.ck-pata--dl, .ck-pata--tc', vaiven(-grados), t);
    this.animar('.ck-todo', [{ transform: 'none' }, { transform: 'translateY(-14px)' }, { transform: 'none' }], {
      duration: paso,
      iterations: pasos,
      easing: 'ease-in-out',
    });
  }

  /** El suelo corre hacia atrás mientras camina en el lugar: dos trazos por paso. */
  private sueloCorre(paso: number, pasos: number): void {
    this.animar('.ck-suelo', [
      { opacity: 0, strokeDashoffset: 0, offset: 0 },
      { opacity: 1, offset: 0.08 },
      { opacity: 1, offset: 0.92 },
      { opacity: 0, strokeDashoffset: -130 * pasos * 2 },
    ], { duration: paso * pasos, easing: 'linear' });
  }

  private menear(veces = 4): void {
    const k = [{ transform: 'none' }];
    for (let i = 0; i < veces; i++) k.push({ transform: 'rotate(-14deg)' }, { transform: 'rotate(12deg)' });
    k.push({ transform: 'none' });
    this.animar('.ck-cola', k, { duration: veces * 230, easing: 'ease-in-out' });
  }

  /* ---------- Utilidades ---------- */

  private animar(selector: string, keyframes: Keyframe[], opciones: KeyframeAnimationOptions = {}): void {
    this.escena()
      .nativeElement.querySelectorAll(selector)
      .forEach((el) => this.animarEl(el, keyframes, opciones));
  }

  private animarEl(el: Element, keyframes: Keyframe[], opciones: KeyframeAnimationOptions): void {
    this.animaciones.push(el.animate(keyframes, opciones));
  }

  private luego(ms: number, fn: () => void): void {
    this.relojes.push(setTimeout(fn, ms));
  }

  /** Corta la orden en curso: animaciones y pasos pendientes. */
  private detener(): void {
    this.relojes.forEach(clearTimeout);
    this.relojes = [];
    this.animaciones.forEach((a) => a.cancel());
    this.animaciones = [];
  }
}
