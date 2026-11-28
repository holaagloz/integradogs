import { NgOptimizedImage } from '@angular/common';
import {
  Component,
  DestroyRef,
  ElementRef,
  afterNextRender,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';
import { BotonWhatsApp } from '../../shared/boton-whatsapp/boton-whatsapp';

/** Lienzo de la ilustración oficial del cocker sentado, en px de la imagen. */
const LIENZO = { ancho: 859, alto: 1000 } as const;

/** Argolla de la placa: de aquí sale la correa (px del lienzo). */
const ARGOLLA = { x: 226, y: 466 } as const;

/**
 * Destellos separados de la ilustración con herramientas/separar_destellos.py.
 * x, y, ancho y alto en px del lienzo; cada uno titila a su ritmo.
 */
const DESTELLOS = [
  { n: 1, x: 610, y: 76, ancho: 79, alto: 137 },
  { n: 2, x: 481, y: 112, ancho: 136, alto: 242 },
  { n: 3, x: 631, y: 231, ancho: 84, alto: 147 },
  { n: 4, x: 102, y: 471, ancho: 65, alto: 111 },
  { n: 5, x: 0, y: 499, ancho: 109, alto: 198 },
  { n: 6, x: 119, y: 596, ancho: 70, alto: 120 },
].map((d, i) => ({
  ...d,
  src: `img/personaje/sentado-magenta-destello-${d.n}.webp`,
  izquierda: `${(d.x / LIENZO.ancho) * 100}%`,
  arriba: `${(d.y / LIENZO.alto) * 100}%`,
  anchoPct: `${(d.ancho / LIENZO.ancho) * 100}%`,
  orden: i,
}));

/** Garabatos de fondo: íconos oficiales en blanco (o amarillo y celeste), ubicados en el CSS (.d1 a .d12). */
const GARABATOS = [
  'estrella',
  'estrella',
  'corazon',
  'huella',
  'hueso',
  'pelota',
  'huella',
  'estrella',
  'pelota',
  'corazon',
  'estrella',
  'pelota',
].map((icono, i) => ({ icono, clase: `d${i + 1}`, orden: i }));

interface Correa {
  readonly ancho: number;
  readonly alto: number;
  readonly trazo: string;
}

/** Posición de un elemento dentro de `base`, sin contar transformaciones (las animaciones no la mueven). */
function cajaEn(el: HTMLElement, base: HTMLElement) {
  let x = 0;
  let y = 0;
  let nodo: HTMLElement | null = el;
  while (nodo && nodo !== base) {
    x += nodo.offsetLeft;
    y += nodo.offsetTop;
    nodo = nodo.offsetParent as HTMLElement | null;
  }
  return { x, y, ancho: el.offsetWidth, alto: el.offsetHeight };
}

const f = (n: number) => n.toFixed(1);

/**
 * Trazo de la correa, de la argolla (s) al borde derecho del botón (e).
 * Con poco espacio cuelga en una curva suave; con espacio hace un rizo a la derecha del dato.
 */
function trazarCorrea(sx: number, sy: number, ex: number, ey: number, datoDerecha: number): string {
  const dx = sx - ex;
  if (dx < 200) {
    const caida = Math.max(18, Math.min(34, Math.abs(dx) * 0.35));
    return `M${f(sx)} ${f(sy)} C${f(sx - dx * 0.35)} ${f(sy + caida)} ${f(ex + dx * 0.35)} ${f(ey + caida)} ${f(ex)} ${f(ey)}`;
  }
  const r = Math.min(16, dx / 14);
  const mx = Math.min(sx - 60, Math.max(ex + dx * 0.52, ex + 2 * (datoDerecha - ex) + 24));
  const my = Math.max(sy, ey) + Math.min(60, dx * 0.22);
  const w = mx - ex;
  return (
    `M${f(sx)} ${f(sy)} C${f(sx - (sx - mx) * 0.2)} ${f(sy + 30)} ${f(mx + (sx - mx) * 0.5)} ${f(my)} ${f(mx)} ${f(my)}` +
    ` A${f(r)} ${f(r)} 0 0 1 ${f(mx)} ${f(my - 2 * r)} A${f(r)} ${f(r)} 0 0 1 ${f(mx)} ${f(my)}` +
    ` C${f(mx - w * 0.15)} ${f(my)} ${f(ex + w * 0.75)} ${f(ey)} ${f(ex)} ${f(ey)}`
  );
}

/**
 * 1. Portada, con la composición del libro de marca 1 y la ilustración oficial del cocker.
 *
 * Firma «la correa»: el cocker llega de un salto, sus destellos se encienden uno a uno y la
 * correa se dibuja desde la placa de su collar hasta el botón. Después sigue vivo: respira,
 * parpadea, sus destellos titilan y la placa se mece. Toda la coreografía es CSS; el código
 * solo traza la correa. Sin JavaScript o con «Reducir movimiento» la portada se ve completa
 * y quieta, y un toque salta la entrada.
 */
@Component({
  selector: 'app-portada',
  imports: [BotonWhatsApp, NgOptimizedImage],
  templateUrl: './portada.html',
  styleUrl: './portada.css',
})
export class SeccionPortada {
  protected readonly portada = SITE_CONTENT.portada;
  protected readonly lugar = SITE_CONTENT.curso.lugar;
  protected readonly destellos = DESTELLOS;
  protected readonly garabatos = GARABATOS;
  protected readonly argolla = ARGOLLA;
  /** Destello de cuatro puntas, el mismo de la ilustración oficial. */
  protected readonly destello =
    'M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14Z';

  private readonly palabras = SITE_CONTENT.portada.titular.trim().split(/\s+/);
  protected readonly linea = this.palabras.slice(0, -1);
  protected readonly gigante = this.palabras.at(-1) ?? '';
  protected readonly letras = [...this.gigante];

  protected readonly firmaSaltada = signal(false);
  protected readonly festeja = signal(false);
  protected readonly correa = signal<Correa | null>(null);

  private readonly seccion = viewChild.required<ElementRef<HTMLElement>>('seccion');
  private readonly cocker = viewChild.required<ElementRef<HTMLElement>>('cocker');
  private readonly acciones = viewChild.required<ElementRef<HTMLElement>>('acciones');
  private readonly dato = viewChild.required<ElementRef<HTMLElement>>('dato');

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const base = this.seccion().nativeElement;
      let cuadro = 0;
      const programar = () => {
        cancelAnimationFrame(cuadro);
        cuadro = requestAnimationFrame(() => this.dibujarCorrea());
      };
      const observador = new ResizeObserver(programar);
      observador.observe(base);
      // Las letras cambian el ancho del título al cargar: se vuelve a trazar
      document.fonts?.ready.then(programar);
      destroyRef.onDestroy(() => {
        observador.disconnect();
        cancelAnimationFrame(cuadro);
      });
    });
  }

  protected saltarFirma(): void {
    this.firmaSaltada.set(true);
  }

  /** Con mouse, al acercarse al botón el cocker festeja: destellos y placa. */
  protected festejar(evento: PointerEvent): void {
    if (evento.pointerType !== 'mouse' || this.festeja()) return;
    this.festeja.set(true);
    setTimeout(() => this.festeja.set(false), 1300);
  }

  private dibujarCorrea(): void {
    const base = this.seccion().nativeElement;
    const boton = this.acciones().nativeElement.querySelector<HTMLElement>('a.boton');
    if (!boton) return;

    const perro = cajaEn(this.cocker().nativeElement, base);
    const escala = perro.ancho / LIENZO.ancho;
    const sx = perro.x + ARGOLLA.x * escala;
    const sy = perro.y + ARGOLLA.y * escala;

    const b = cajaEn(boton, base);
    const ex = b.x + b.ancho - 6;
    const ey = b.y + b.alto / 2;

    const d = cajaEn(this.dato().nativeElement, base);
    this.correa.set({
      ancho: base.offsetWidth,
      alto: base.offsetHeight,
      trazo: trazarCorrea(sx, sy, ex, ey, d.x + d.ancho),
    });
  }
}
