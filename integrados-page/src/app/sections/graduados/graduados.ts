import { Component } from '@angular/core';
import { etiquetaPendiente } from '../../core/content/content.model';
import { SITE_CONTENT } from '../../core/content/site-content';
import { Dato } from '../../shared/dato/dato';
import { Fuente } from '../../shared/fuente/fuente';

/** 5. Graduados. Fondo blanco; estrella amarilla sobre cada foto; gesto: destello. */
@Component({
  selector: 'app-graduados',
  imports: [Dato, Fuente],
  template: `
    <section id="graduados" class="seccion" aria-labelledby="graduados-titulo">
      <div class="contenedor">
        <h2 id="graduados-titulo" class="titulo-seccion">{{ contenido.titulo }}</h2>

        @for (cifra of contenido.cifras; track cifra.texto) {
          <p>
            <strong>{{ cifra.valor }}</strong> {{ cifra.texto }}<br />
            <app-fuente [fuente]="cifra.fuente" />
          </p>
        }

        <ul>
          @for (caso of casos; track caso.perro) {
            <li>
              <h3>{{ caso.perro }}</h3>
              <p>{{ caso.descripcion }}</p>
              @if (caso.marcadorFoto; as etiqueta) {
                <mark class="marcador">{{ etiqueta }}</mark>
              }
            </li>
          }
        </ul>

        <p><app-dato [valor]="contenido.testimonio" /></p>
        <p><app-dato [valor]="contenido.permisoImagenes" /></p>
      </div>
    </section>
  `,
})
export class SeccionGraduados {
  protected readonly contenido = SITE_CONTENT.graduados;
  protected readonly casos = SITE_CONTENT.graduados.casos.map((caso) => ({
    ...caso,
    marcadorFoto: etiquetaPendiente(caso.foto),
  }));
}
