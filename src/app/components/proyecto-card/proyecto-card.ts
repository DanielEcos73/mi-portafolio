import { Component, input, output } from '@angular/core';
import { Proyecto } from '../../data/portafolio.data';

/** Tarjeta de proyecto: miniatura con botón de demo (si tiene video), resumen, impacto y tecnologías. */
@Component({
  selector: 'app-proyecto-card',
  template: `
    <article class="p-card">
      @if (proyecto().video) {
        <button type="button" class="p-thumb" (click)="verDemo.emit(proyecto())" [attr.aria-label]="'Ver demo de ' + proyecto().titulo">
          <img [src]="proyecto().poster" alt="" loading="lazy" width="1280" height="720">
          <span class="p-play"><span><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4 2.5v11l9-5.5z"/></svg>Ver demo</span></span>
        </button>
      }
      <div class="p-body">
        <h3 class="p-title">{{ proyecto().titulo }}</h3>
        <p class="p-resumen">{{ conDetalle() ? proyecto().descripcion : proyecto().resumen }}</p>
        @if (proyecto().impacto) {
          <p class="p-impacto">{{ proyecto().impacto }}</p>
        }
        <div class="tags">
          @for (t of proyecto().tecnologias; track t) { <span class="tag">{{ t }}</span> }
        </div>
      </div>
    </article>
  `
})
export class ProyectoCard {
  readonly proyecto = input.required<Proyecto>();
  readonly conDetalle = input(false);
  readonly verDemo = output<Proyecto>();
}
