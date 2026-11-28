import { Component } from '@angular/core';
import { etiquetaPendiente } from '../../core/content/content.model';
import { SITE_CONTENT } from '../../core/content/site-content';
import { Dato } from '../../shared/dato/dato';

/** 4. Teacher Fati. Fondo papel; sello como marca de agua en su foto; gesto: estampa. */
@Component({
  selector: 'app-teacher-fati',
  imports: [Dato],
  template: `
    <section id="teacher-fati" class="seccion teacher-fati" aria-labelledby="teacher-fati-titulo">
      <div class="contenedor">
        <p class="ceja">{{ marca.apodo }}</p>
        <h2 id="teacher-fati-titulo" class="titulo-seccion">{{ marca.instructora }}</h2>

        @if (marcadorFoto; as etiqueta) {
          <p>
            <mark class="marcador">{{ etiqueta }}</mark>
          </p>
        }
        <p><app-dato [valor]="contenido.presentacion" /></p>

        <h3>Certificación</h3>
        <p>
          {{ contenido.certificacion.curso }}, {{ contenido.certificacion.entidad }}.
          {{ contenido.certificacion.detalle }}
        </p>
        <p>{{ contenido.certificacion.respaldo }}</p>
        @if (marcadorCertificado; as etiqueta) {
          <p>
            <mark class="marcador">{{ etiqueta }}</mark>
          </p>
        }

        <ul>
          @for (distintivo of contenido.distintivos; track distintivo) {
            <li>{{ distintivo }}</li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    .teacher-fati {
      background: var(--papel);
    }
  `,
})
export class SeccionTeacherFati {
  protected readonly contenido = SITE_CONTENT.teacherFati;
  protected readonly marca = SITE_CONTENT.marca;
  protected readonly marcadorFoto = etiquetaPendiente(SITE_CONTENT.teacherFati.foto);
  protected readonly marcadorCertificado = etiquetaPendiente(
    SITE_CONTENT.teacherFati.certificacion.imagen,
  );
}
