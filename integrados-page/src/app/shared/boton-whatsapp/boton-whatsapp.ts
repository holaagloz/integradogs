import { Component, computed, input } from '@angular/core';
import { OrigenWhatsApp } from '../../core/content/content.model';
import { SITE_CONTENT } from '../../core/content/site-content';
import { enlaceWhatsAppDesde } from '../../core/whatsapp/whatsapp-link';

/**
 * Botón que abre WhatsApp con el mensaje del lugar donde está (`origen`).
 * Por defecto lleva el verbo principal de la página.
 */
@Component({
  selector: 'app-boton-whatsapp',
  host: { class: 'boton-whatsapp' },
  template: `
    <a
      class="boton"
      [class.boton--claro]="variante() === 'claro'"
      [class.boton--chico]="tamano() === 'chico'"
      [href]="enlace()"
      target="_blank"
      rel="noopener"
    >
      <span class="boton__icono" aria-hidden="true">
        <svg viewBox="0 0 24 24" focusable="false">
          <path
            fill="currentColor"
            d="M12 2.2A9.7 9.7 0 0 0 3.7 16.9L2.4 21.6l4.8-1.3A9.7 9.7 0 1 0 12 2.2Zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A8 8 0 1 1 12 19.9Zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8.9c-.1.2-.3.2-.5.1a6.5 6.5 0 0 1-3.2-2.8c-.2-.4.2-.4.7-1.3.1-.1 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6a2.5 2.5 0 0 0 1.7-1.2 2 2 0 0 0 .1-1.2c0-.1-.2-.2-.5-.3Z"
          />
        </svg>
      </span>
      {{ texto() }}<span class="sr-only"> (abre WhatsApp)</span>
    </a>
  `,
})
export class BotonWhatsApp {
  readonly origen = input.required<OrigenWhatsApp>();
  readonly texto = input(SITE_CONTENT.llamado.principal);
  readonly variante = input<'principal' | 'claro'>('principal');
  readonly tamano = input<'normal' | 'chico'>('normal');

  protected readonly enlace = computed(() => enlaceWhatsAppDesde(this.origen()));
}
