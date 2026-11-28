import { Component } from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';
import { BotonWhatsApp } from '../../shared/boton-whatsapp/boton-whatsapp';
import { Dato } from '../../shared/dato/dato';

/** 6. A domicilio. Fondo celeste con patrón; cocker celeste sentado; gesto: aparecer. */
@Component({
  selector: 'app-domicilio',
  imports: [BotonWhatsApp, Dato],
  template: `
    <section id="domicilio" class="seccion domicilio patron" aria-labelledby="domicilio-titulo">
      <div class="contenedor">
        <h2 id="domicilio-titulo" class="titulo-seccion">{{ contenido.titulo }}</h2>
        <p class="domicilio__texto">{{ contenido.descripcion }}</p>
        <ul>
          @for (servicio of contenido.incluye; track servicio) {
            <li>{{ servicio }}</li>
          }
        </ul>
        <p>Inversión: <app-dato [valor]="contenido.precio" /></p>
        <p>Zona: <app-dato [valor]="contenido.zona" /></p>
        <app-boton-whatsapp origen="domicilio" [texto]="contenido.boton" variante="claro" />
      </div>
    </section>
  `,
  styles: `
    .domicilio {
      --pc: var(--blanco);
      --po: 0.5;
      background: var(--celeste);
    }
    .domicilio__texto {
      max-width: 60ch;
    }
  `,
})
export class SeccionDomicilio {
  protected readonly contenido = SITE_CONTENT.domicilio;
}
