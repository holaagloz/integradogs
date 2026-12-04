import { Component } from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';
import { Revelar } from '../../shared/revelar/revelar';

/**
 * 2b. Materiales: la guía rápida de las pecheras aprobadas (C-06).
 * Va justo después del curso, a donde lleva el botón «Ver materiales». Aurora oficial como las
 * láminas de Fátima; cada pechera es una hoja sticker con su forma dibujada al estilo de la
 * marca (correas con borde de tinta). No usa fotos de las tiendas: son de terceros.
 */
@Component({
  selector: 'app-materiales',
  imports: [Revelar],
  templateUrl: './materiales.html',
  styleUrl: './materiales.css',
})
export class SeccionMateriales {
  protected readonly contenido = SITE_CONTENT.materiales;
  protected readonly destello =
    'M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14Z';

  /**
   * Correas de cada forma, vistas de frente (viewBox 200 × 150). Se pintan dos veces: primero
   * gruesas en tinta (el borde) y encima en color, como el trazo del cocker.
   */
  protected readonly correas = {
    // H: correa del cuello y del pecho, unidas por la del lomo
    H: ['M36 42H164', 'M26 110H174', 'M100 42V110'],
    // Y: lazo sobre la espalda, los dos brazos que bajan al pecho, el tirante y la cincha
    Y: ['M40 116Q100 142 160 116', 'M52 24Q100 4 148 24', 'M52 24Q62 70 100 82', 'M148 24Q138 70 100 82', 'M100 82V136'],
  } as const;
}
