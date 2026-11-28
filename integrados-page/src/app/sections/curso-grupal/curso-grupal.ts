import { Component } from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';
import { formatearColones } from '../../core/format/colones';
import { BotonWhatsApp } from '../../shared/boton-whatsapp/boton-whatsapp';
import { Dato } from '../../shared/dato/dato';
import { Fuente } from '../../shared/fuente/fuente';

/** 2. Curso grupal. Fondo blanco con ficha en papel; huellas para los pasos, estrellas para lo que aprende. */
@Component({
  selector: 'app-curso-grupal',
  imports: [BotonWhatsApp, Dato, Fuente],
  template: `
    <section id="curso" class="seccion" aria-labelledby="curso-titulo">
      <div class="contenedor">
        <p class="ceja">{{ curso.titulo }}</p>
        <h2 id="curso-titulo" class="titulo-seccion">{{ curso.nombre }}</h2>

        <dl>
          <dt>Inicio</dt>
          <dd>
            <time [attr.datetime]="curso.inicio.fecha">{{ curso.inicio.texto }}</time>
          </dd>
          <dt>Horario</dt>
          <dd>{{ curso.horario }}</dd>
          <dt>Duración</dt>
          <dd>{{ curso.duracion }}</dd>
          <dt>Lugar</dt>
          <dd>{{ curso.lugar }}</dd>
          <dt>Inversión</dt>
          @for (precio of curso.precios; track precio.colones) {
            <dd>{{ colones(precio.colones) }} {{ precio.detalle }}</dd>
          }
          <dt>Reserva</dt>
          <dd>{{ curso.reserva.porcentaje }} % ({{ colones(curso.reserva.colones) }})</dd>
          <dt>Grupo</dt>
          <dd>{{ curso.grupo }}, {{ curso.cupos }} cupos por edición</dd>
          <dt>Requisito</dt>
          <dd>{{ curso.requisito }}. {{ curso.edades }}.</dd>
        </dl>

        <h3>Lo que aprende tu perro</h3>
        <ul>
          @for (tema of curso.aprende; track tema) {
            <li>{{ tema }}</li>
          }
        </ul>
        <p>{{ curso.cierre }}</p>
        <p>Guía de pecheras: <app-dato [valor]="curso.guiaPecheras" /></p>

        <app-boton-whatsapp origen="curso" />
        <p><app-fuente [fuente]="curso.fuente" /></p>
      </div>
    </section>
  `,
})
export class SeccionCursoGrupal {
  protected readonly curso = SITE_CONTENT.curso;
  protected readonly colones = formatearColones;
}
