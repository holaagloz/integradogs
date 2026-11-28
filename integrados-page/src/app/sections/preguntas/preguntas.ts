import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';
import { BotonWhatsApp } from '../../shared/boton-whatsapp/boton-whatsapp';
import { Revelar } from '../../shared/revelar/revelar';

/**
 * 7. Preguntas. Fondo papel con el patrón en violeta.
 * Cada pregunta es una tarjeta sticker con un hueso; abajo (al costado en escritorio), el cocker
 * con un globo «?» sentado sobre la tarjeta para escribirle a Fati.
 * Acordeón nativo (<details name>): se abre y se cierra aunque falle el JavaScript, y abre una a la vez.
 * Gesto de la sección: el hueso se menea al abrir la pregunta.
 */
@Component({
  selector: 'app-preguntas',
  imports: [NgOptimizedImage, BotonWhatsApp, Revelar],
  templateUrl: './preguntas.html',
  styleUrl: './preguntas.css',
})
export class SeccionPreguntas {
  protected readonly contenido = SITE_CONTENT.preguntas;
  protected readonly destello =
    'M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14Z';
}
