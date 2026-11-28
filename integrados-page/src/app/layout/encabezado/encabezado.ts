import { Component, signal } from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';
import { BotonWhatsApp } from '../../shared/boton-whatsapp/boton-whatsapp';

/**
 * Menú del sitio, transparente sobre la portada.
 * Celular: logo y botón «Menú» que abre la lista. Escritorio: enlaces y botón principal en línea.
 * Pendiente para la etapa de movimiento: fijarlo al bajar (blanco) y esconderlo al bajar rápido.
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

  protected alternar(): void {
    this.abierto.update((valor) => !valor);
  }

  protected cerrar(): void {
    this.abierto.set(false);
  }
}
