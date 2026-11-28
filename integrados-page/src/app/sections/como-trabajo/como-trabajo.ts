import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';
import { Revelar } from '../../shared/revelar/revelar';

/**
 * 3. Cómo trabajo. Violeta con el patrón oficial.
 * Su frase grande a la izquierda; a la derecha, una hoja de papel con los pilares y el cocker
 * celeste asomado encima, con un corazón que late. Gesto de la sección: el latido.
 */
@Component({
  selector: 'app-como-trabajo',
  imports: [NgOptimizedImage, Revelar],
  templateUrl: './como-trabajo.html',
  styleUrl: './como-trabajo.css',
})
export class SeccionComoTrabajo {
  protected readonly contenido = SITE_CONTENT.comoTrabajo;
  protected readonly marca = SITE_CONTENT.marca;
  protected readonly destello =
    'M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14Z';
}
