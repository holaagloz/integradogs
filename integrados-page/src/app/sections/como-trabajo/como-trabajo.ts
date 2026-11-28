import { Component } from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';

/** 3. Cómo trabajo. Fondo violeta con patrón suave; corazón y busto celeste; gesto: latido. */
@Component({
  selector: 'app-como-trabajo',
  template: `
    <section
      id="como-trabajo"
      class="seccion como-trabajo patron"
      aria-labelledby="como-trabajo-titulo"
    >
      <div class="contenedor">
        <h2 id="como-trabajo-titulo" class="titulo-seccion">{{ contenido.titulo }}</h2>

        <blockquote>
          @for (frase of contenido.manifiesto; track $index) {
            <p>{{ frase }}</p>
          }
          <footer>{{ marca.instructora }}, {{ marca.apodo }}</footer>
        </blockquote>

        <h3>Lo que no usamos</h3>
        <ul>
          @for (herramienta of contenido.noUsamos; track herramienta) {
            <li>{{ herramienta }}</li>
          }
        </ul>

        @for (pilar of contenido.pilares; track pilar.titulo) {
          <h3>{{ pilar.titulo }}</h3>
          <p>{{ pilar.texto }}</p>
        }
      </div>
    </section>
  `,
  styles: `
    .como-trabajo {
      --pc: var(--blanco);
      --po: 0.08;
      background: var(--violeta);
      color: var(--blanco);
    }
    blockquote {
      margin: 24px 0;
    }
  `,
})
export class SeccionComoTrabajo {
  protected readonly contenido = SITE_CONTENT.comoTrabajo;
  protected readonly marca = SITE_CONTENT.marca;
}
