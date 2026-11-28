import { Component, computed, input } from '@angular/core';
import { Dato as ValorDato, etiquetaPendiente } from '../../core/content/content.model';

/** Muestra un dato confirmado, o su marcador amarillo si todavía está pendiente. */
@Component({
  selector: 'app-dato',
  template: `
    @if (marcador(); as etiqueta) {
      <mark class="marcador">{{ etiqueta }}</mark>
    } @else {
      {{ valor() }}
    }
  `,
})
export class Dato {
  readonly valor = input.required<ValorDato>();

  protected readonly marcador = computed(() => etiquetaPendiente(this.valor()));
}
