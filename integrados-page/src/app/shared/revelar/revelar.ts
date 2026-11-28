import { DestroyRef, Directive, ElementRef, afterNextRender, inject } from '@angular/core';

/**
 * Revela una sección al entrar en pantalla.
 *
 * Solo esconde lo que todavía está abajo, y solo ya en el navegador: sin JavaScript, si
 * Angular no arranca o con «Reducir movimiento», nada se oculta. Agrega al elemento la clase
 * `por-revelar` y, al verse, la cambia por `revelado`; los estilos de cada sección deciden
 * qué se mueve (los elementos con `data-revela` usan la animación común de styles.css).
 */
@Directive({ selector: '[appRevelar]' })
export class Revelar {
  constructor() {
    const el = inject<ElementRef<HTMLElement>>(ElementRef).nativeElement;
    const destroyRef = inject(DestroyRef);

    afterNextRender(() => {
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (el.getBoundingClientRect().top < innerHeight * 0.9) return;

      el.classList.add('por-revelar');
      const observador = new IntersectionObserver(
        (entradas) => {
          if (!entradas.some((e) => e.isIntersecting)) return;
          el.classList.replace('por-revelar', 'revelado');
          observador.disconnect();
        },
        { rootMargin: '0px 0px -15% 0px' },
      );
      observador.observe(el);
      destroyRef.onDestroy(() => observador.disconnect());
    });
  }
}
