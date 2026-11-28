import { Component, computed, input } from '@angular/core';
import { Fuente as DatosFuente } from '../../core/content/content.model';
import { formatearFecha } from '../../core/format/fecha';

/** Línea visible con el origen y la fecha de un dato publicado. */
@Component({
  selector: 'app-fuente',
  template: `<small class="nota">Fuente: {{ fuente().origen }}, {{ fecha() }}.</small>`,
})
export class Fuente {
  readonly fuente = input.required<DatosFuente>();

  protected readonly fecha = computed(() => formatearFecha(this.fuente().fecha));
}
