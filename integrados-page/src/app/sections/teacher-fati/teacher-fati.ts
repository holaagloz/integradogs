import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';
import { Revelar } from '../../shared/revelar/revelar';

/**
 * 4. Teacher Fati. Fondo papel con el patrón en magenta.
 * Su foto en polaroid con el sello oficial estampado y el certificado pegado al lado;
 * al otro lado, su historia en momentos, que termina en su presente destacado en una hoja.
 * Gesto de la sección: la estampa del sello.
 */
@Component({
  selector: 'app-teacher-fati',
  imports: [NgOptimizedImage, Revelar],
  templateUrl: './teacher-fati.html',
  styleUrl: './teacher-fati.css',
})
export class SeccionTeacherFati {
  protected readonly contenido = SITE_CONTENT.teacherFati;
  protected readonly destello =
    'M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14Z';
}
