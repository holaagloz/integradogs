import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';
import { BotonWhatsApp } from '../../shared/boton-whatsapp/boton-whatsapp';
import { Dato } from '../../shared/dato/dato';
import { Revelar } from '../../shared/revelar/revelar';

/**
 * 6. A domicilio. Celeste con el patrón oficial.
 * El texto y el botón a la izquierda; a la derecha, una casa dibujada al estilo de la marca con
 * lo que se trabaja adentro y el cocker asomado detrás del techo, como en Cómo trabajo.
 * Gesto de la sección: corazones que salen por la chimenea.
 */
@Component({
  selector: 'app-domicilio',
  imports: [NgOptimizedImage, BotonWhatsApp, Dato, Revelar],
  templateUrl: './domicilio.html',
  styleUrl: './domicilio.css',
})
export class SeccionDomicilio {
  protected readonly contenido = SITE_CONTENT.domicilio;
  /** Ícono decorativo de cada servicio, en el orden de `incluye`. */
  protected readonly iconos = ['huella', 'estrella', 'corazon'] as const;
}
