import { NgOptimizedImage } from '@angular/common';
import { Component } from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';
import { Dato } from '../../shared/dato/dato';
import { Fuente } from '../../shared/fuente/fuente';
import { Revelar } from '../../shared/revelar/revelar';

/**
 * 5. Graduados. Fondo blanco.
 * Las cifras en medallas, el álbum de 4 polaroids del libro 1 (caen y se pegan) con una
 * estrella amarilla en cada foto, y el cuadro de honor con los casos.
 * Cierra con tres reseñas reales de familias.
 * Gesto de la sección: el destello de las estrellas.
 */
@Component({
  selector: 'app-graduados',
  imports: [NgOptimizedImage, Dato, Fuente, Revelar],
  templateUrl: './graduados.html',
  styleUrl: './graduados.css',
})
export class SeccionGraduados {
  protected readonly contenido = SITE_CONTENT.graduados;
  protected readonly estrellas = [1, 2, 3, 4, 5] as const;
  protected readonly destello =
    'M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14Z';
}
