import { Component, DestroyRef, afterNextRender, inject, signal } from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';
import { BotonWhatsApp } from '../../shared/boton-whatsapp/boton-whatsapp';

/** Píxeles de recorrido en una misma dirección antes de esconder o mostrar el menú. */
const TOLERANCIA = 8;

/**
 * Menú del sitio.
 * Celular: logo y botón «Menú» que abre la lista. Escritorio: enlaces y botón principal en línea.
 *
 * Con JavaScript queda fijo arriba: transparente sobre la portada y blanco al pasarla.
 * Se esconde al bajar y reaparece al subir, salvo con la lista abierta o con el foco dentro
 * (eso último lo resuelve el CSS con :focus-within). Sin JavaScript queda como estaba:
 * transparente sobre la portada y se va con el scroll.
 */
@Component({
  selector: 'app-encabezado',
  imports: [BotonWhatsApp],
  host: { '(document:keydown.escape)': 'cerrar()' },
  templateUrl: './encabezado.html',
  styleUrl: './encabezado.css',
})
export class Encabezado {
  protected readonly marca = SITE_CONTENT.marca;
  protected readonly menu = SITE_CONTENT.menu;
  protected readonly abierto = signal(false);

  /** El seguimiento del scroll ya corre: recién ahí el menú pasa a ser fijo. */
  protected readonly listo = signal(false);
  /** Ya pasó la portada: fondo blanco. */
  protected readonly solido = signal(false);
  protected readonly oculto = signal(false);

  constructor() {
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      const portada = document.querySelector<HTMLElement>('main > :first-child');
      const menuAlto = () =>
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--menu-alto')) ||
        64;

      let ultimoY = scrollY;
      let cuadro = 0;

      const actualizar = () => {
        cuadro = 0;
        const y = scrollY;
        const alto = menuAlto();
        const finPortada = portada ? portada.getBoundingClientRect().bottom : alto;
        this.solido.set(finPortada <= alto);

        const recorrido = y - ultimoY;
        if (y <= alto || this.abierto()) {
          this.oculto.set(false);
        } else if (Math.abs(recorrido) >= TOLERANCIA) {
          this.oculto.set(recorrido > 0);
        } else {
          return; // movimiento chico: se acumula hasta pasar la tolerancia
        }
        ultimoY = y;
      };

      const alMover = () => {
        if (!cuadro) cuadro = requestAnimationFrame(actualizar);
      };

      actualizar();
      this.listo.set(true);
      addEventListener('scroll', alMover, { passive: true });
      addEventListener('resize', alMover, { passive: true });
      destroyRef.onDestroy(() => {
        removeEventListener('scroll', alMover);
        removeEventListener('resize', alMover);
        cancelAnimationFrame(cuadro);
      });
    });
  }

  protected alternar(): void {
    this.abierto.update((valor) => !valor);
    if (this.abierto()) this.oculto.set(false);
  }

  protected cerrar(): void {
    this.abierto.set(false);
  }
}
