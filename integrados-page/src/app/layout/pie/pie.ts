import { Component } from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';
import { enlaceWhatsAppDesde } from '../../core/whatsapp/whatsapp-link';

/**
 * Pie del sitio: violeta con el logo principal en blanco (libro 2, tabla «En la web»; sin movimiento propio).
 * Marca y lema, enlaces a las secciones, WhatsApp e Instagram, y la base con los derechos,
 * «Volver arriba» y la firma de Studio Gloz.
 *
 * La firma lleva la identidad del estudio (su azul y su logo) en la forma de esta web: un sticker
 * con borde de tinta y sombra sólida. El azul Gloz solo vive ahí.
 */
@Component({
  selector: 'app-pie',
  templateUrl: './pie.html',
  styleUrl: './pie.css',
})
export class Pie {
  protected readonly marca = SITE_CONTENT.marca;
  protected readonly contacto = SITE_CONTENT.contacto;
  protected readonly menu = SITE_CONTENT.menu;
  protected readonly pie = SITE_CONTENT.pie;
  protected readonly enlaceWhatsApp = enlaceWhatsAppDesde('pie');
}
