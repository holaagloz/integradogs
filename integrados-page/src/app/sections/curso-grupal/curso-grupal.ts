import { LowerCasePipe } from '@angular/common';
import { Component } from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';
import { formatearColones } from '../../core/format/colones';
import { partesFecha } from '../../core/format/fecha';
import { BotonWhatsApp } from '../../shared/boton-whatsapp/boton-whatsapp';
import { Revelar } from '../../shared/revelar/revelar';
import { LoQueAprende } from './lo-que-aprende/lo-que-aprende';

const curso = SITE_CONTENT.curso;
const inicio = partesFecha(curso.inicio.fecha);

/** Íconos de trazo de la ficha (24 x 24). */
const ICONOS = {
  reloj: 'M12 3.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17ZM12 7.5V12l3 2',
  semanas: 'M3.5 8a3 3 0 0 1 3-3h11a3 3 0 0 1 3 3v9.5a3 3 0 0 1-3 3h-11a3 3 0 0 1-3-3ZM3.5 10h17M8 3v4M16 3v4M9 15l2 2 4-4',
  lugar: 'M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11ZM12 7.6a2.4 2.4 0 1 0 0 4.8 2.4 2.4 0 0 0 0-4.8Z',
  grupo: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM2.5 20c.4-3.6 3-6 6.5-6s6.1 2.4 6.5 6M16 4.3a3.5 3.5 0 0 1 0 6.4M18.5 14.5c1.7.9 2.8 2.9 3 5.5',
  requisito: 'M5 12.5l4.5 4.5L19 7.5',
  // Corazón: perros sociables, sin problemas de agresividad
  conducta: 'M12 19s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 6.2a4.3 4.3 0 0 1 7.5 2.6C19.5 14.4 12 19 12 19Z',
} as const;

/**
 * 2. Curso grupal: lo más importante de la página.
 * Ficha de papel tipo sticker con fecha, horario, lugar y precio; «Así funciona» como un
 * rastro de huellas y «Lo que aprende» con el cocker que hace cada orden (LoQueAprende).
 */
@Component({
  selector: 'app-curso-grupal',
  imports: [BotonWhatsApp, LoQueAprende, LowerCasePipe, Revelar],
  templateUrl: './curso-grupal.html',
  styleUrl: './curso-grupal.css',
})
export class SeccionCursoGrupal {
  protected readonly curso = curso;
  protected readonly iconos = ICONOS;
  protected readonly inicio = {
    ...inicio,
    // «Sábado 9 de enero de 2027» → «Sábado»
    semana: curso.inicio.texto.split(' ')[0],
    mesCorto: inicio.mes.slice(0, 3),
  };
  protected readonly precioPrincipal = curso.precios[0];
  protected readonly preciosExtra = curso.precios.slice(1);
  protected readonly reserva = `${curso.reserva.porcentaje} % (${formatearColones(curso.reserva.colones)})`;
  protected readonly colones = formatearColones;
  protected readonly destello =
    'M0 -14 C2 -4 4 -2 14 0 C4 2 2 4 0 14 C-2 4 -4 2 -14 0 C-4 -2 -2 -4 0 -14Z';
}
