import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { esPendiente } from '../../core/content/content.model';
import { SITE_CONTENT } from '../../core/content/site-content';
import { enlaceWhatsAppDesde } from '../../core/whatsapp/whatsapp-link';
import { BotonWhatsApp } from '../../shared/boton-whatsapp/boton-whatsapp';
import { Dato } from '../../shared/dato/dato';
import { Revelar } from '../../shared/revelar/revelar';

/**
 * 8. Contacto. Fondo aurora con el patrón en blanco.
 * Como la aurora es clara, el texto no va directo sobre ella: va en dos stickers de papel.
 * - Un globo de chat con el titular y el botón; encima se asoma el busto coral.
 * - Una tarjeta con los datos de contacto.
 * Gesto de la sección: una pelota rebota sobre el globo y el cocker la sigue con la cabeza.
 * Sin formulario: el botón abre WhatsApp. La barra fija del celular se esconderá al llegar aquí.
 */
@Component({
  selector: 'app-contacto',
  imports: [NgOptimizedImage, BotonWhatsApp, Dato, Revelar],
  templateUrl: './contacto.html',
  styleUrl: './contacto.css',
})
export class SeccionContacto {
  protected readonly seccion = SITE_CONTENT.contactoSeccion;
  protected readonly contacto = SITE_CONTENT.contacto;
  protected readonly marca = SITE_CONTENT.marca;
  protected readonly enlaceWhatsApp = enlaceWhatsAppDesde('contacto');
  /** El correo se vuelve enlace solo cuando Fátima lo confirme; mientras, se ve el marcador. */
  protected readonly correo = esPendiente(this.contacto.correo) ? null : this.contacto.correo;
  protected readonly destello =
    'M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14Z';
}
