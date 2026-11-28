import { Component } from '@angular/core';
import { SITE_CONTENT } from '../../core/content/site-content';

/** Pie del sitio: violeta con el logo principal en blanco (libro 2, tabla "En la web"). */
@Component({
  selector: 'app-pie',
  template: `
    <footer class="pie">
      <div class="contenedor pie__contenido">
        <span class="pinta m-logo pie__logo" role="img" [attr.aria-label]="marca.nombre"></span>
        <p>{{ marca.lema }}</p>
        <p>
          <a [href]="marca.instagram.url" target="_blank" rel="noopener">{{
            marca.instagram.usuario
          }}</a>
          · WhatsApp {{ contacto.whatsapp.visible }}
        </p>
      </div>
    </footer>
  `,
  styles: `
    .pie {
      padding-block: 56px;
      background: var(--violeta);
      color: var(--blanco);
      text-align: center;
    }
    .pie__logo {
      --c: var(--blanco);
      width: min(70%, 240px);
      margin: 0 auto 18px;
    }
    .pie p {
      margin: 0 0 6px;
      font: 500 0.95rem/1.5 var(--f-sub);
    }
    .pie a {
      color: inherit;
    }
  `,
})
export class Pie {
  protected readonly marca = SITE_CONTENT.marca;
  protected readonly contacto = SITE_CONTENT.contacto;
}
