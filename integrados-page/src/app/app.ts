import { Component } from '@angular/core';
import { Encabezado } from './layout/encabezado/encabezado';
import { Pie } from './layout/pie/pie';
import { SeccionComoTrabajo } from './sections/como-trabajo/como-trabajo';
import { SeccionContacto } from './sections/contacto/contacto';
import { SeccionCursoGrupal } from './sections/curso-grupal/curso-grupal';
import { SeccionDomicilio } from './sections/domicilio/domicilio';
import { SeccionGraduados } from './sections/graduados/graduados';
import { SeccionMateriales } from './sections/materiales/materiales';
import { SeccionPortada } from './sections/portada/portada';
import { SeccionPreguntas } from './sections/preguntas/preguntas';
import { SeccionTeacherFati } from './sections/teacher-fati/teacher-fati';

/** Página única: el orden de las secciones es el del plan aprobado. */
@Component({
  selector: 'app-root',
  imports: [
    Encabezado,
    Pie,
    SeccionPortada,
    SeccionCursoGrupal,
    SeccionMateriales,
    SeccionComoTrabajo,
    SeccionTeacherFati,
    SeccionGraduados,
    SeccionDomicilio,
    SeccionPreguntas,
    SeccionContacto,
  ],
  template: `
    <a class="saltar" href="#contenido">Saltar al contenido</a>
    <app-encabezado />
    <main id="contenido" tabindex="-1">
      <app-portada />
      <app-curso-grupal />
      <app-materiales />
      <app-como-trabajo />
      <app-teacher-fati />
      <app-graduados />
      <app-domicilio />
      <app-preguntas />
      <app-contacto />
    </main>
    <app-pie />
  `,
})
export class App {}
