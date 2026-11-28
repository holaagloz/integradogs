import { Component } from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';
import { BotonWhatsApp } from '../../shared/boton-whatsapp/boton-whatsapp';

/**
 * 7. Preguntas. Fondo papel; hueso en cada pregunta; gesto: meneo al abrir.
 * Acordeón nativo (<details>): se abre y se cierra aunque falle el JavaScript.
 */
@Component({
  selector: 'app-preguntas',
  imports: [BotonWhatsApp],
  template: `
    <section id="preguntas" class="seccion preguntas" aria-labelledby="preguntas-titulo">
      <div class="contenedor">
        <h2 id="preguntas-titulo" class="titulo-seccion">{{ contenido.titulo }}</h2>
        @for (item of contenido.lista; track item.pregunta) {
          <details>
            <summary>{{ item.pregunta }}</summary>
            <p>{{ item.respuesta }}</p>
          </details>
        }
        <p>¿Te quedó otra duda?</p>
        <app-boton-whatsapp origen="preguntas" texto="Preguntale a Fati" variante="claro" />
      </div>
    </section>
  `,
  styles: `
    .preguntas {
      background: var(--papel);
    }
    summary {
      min-height: var(--tactil);
      padding-block: 10px;
      font: 700 var(--fs-h3) / 1.2 var(--f-titulo);
      cursor: pointer;
    }
  `,
})
export class SeccionPreguntas {
  protected readonly contenido = SITE_CONTENT.preguntas;
}
