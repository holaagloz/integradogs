import { Component } from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';
import { BotonWhatsApp } from '../../shared/boton-whatsapp/boton-whatsapp';
import { Dato } from '../../shared/dato/dato';

/**
 * 8. Contacto. Fondo aurora con patrón; busto coral y pelota; gesto: rebote.
 * Sin formulario: el botón abre WhatsApp. La barra fija del celular se esconderá al llegar aquí.
 */
@Component({
  selector: 'app-contacto',
  imports: [BotonWhatsApp, Dato],
  template: `
    <section id="contacto" class="seccion aurora patron contacto" aria-labelledby="contacto-titulo">
      <div class="contenedor">
        <h2 id="contacto-titulo" class="titulo-seccion">{{ seccion.titulo }}</h2>
        <p class="contacto__texto">{{ seccion.texto }}</p>
        <app-boton-whatsapp origen="contacto" />
        <ul class="contacto__datos">
          <li>WhatsApp: {{ contacto.whatsapp.visible }} ({{ contacto.whatsapp.titular }})</li>
          <li>
            Instagram:
            <a [href]="marca.instagram.url" target="_blank" rel="noopener">{{
              marca.instagram.usuario
            }}</a>
          </li>
          <li>Correo: <app-dato [valor]="contacto.correo" /></li>
          <li>Horario de atención: <app-dato [valor]="contacto.horarioAtencion" /></li>
          <li>Clases en {{ contacto.zona }}</li>
        </ul>
      </div>
    </section>
  `,
  styles: `
    .contacto {
      --po: 0.12;
    }
    .contacto__texto {
      max-width: 50ch;
    }
    .contacto__datos {
      margin-top: 28px;
    }
    .contacto__datos a {
      color: inherit;
    }
  `,
})
export class SeccionContacto {
  protected readonly seccion = SITE_CONTENT.contactoSeccion;
  protected readonly contacto = SITE_CONTENT.contacto;
  protected readonly marca = SITE_CONTENT.marca;
}
