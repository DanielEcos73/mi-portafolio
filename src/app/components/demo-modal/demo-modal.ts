import { Component, input, output } from '@angular/core';
import { Proyecto } from '../../data/portafolio.data';

/** Reproductor de la demo de un proyecto (videos con datos ficticios en public/demos). */
@Component({
  selector: 'app-demo-modal',
  host: { '(document:keydown.escape)': 'cerrar.emit()' },
  template: `
    <div class="demo-overlay" (click)="cerrar.emit()" role="dialog" aria-modal="true" [attr.aria-label]="'Demo: ' + proyecto().titulo">
      <div class="demo-modal" (click)="$event.stopPropagation()">
        <video [src]="proyecto().video" [poster]="proyecto().poster" controls autoplay muted playsinline loop></video>
        <div class="demo-info">
          <div class="demo-head">
            <h2>{{ proyecto().titulo }}</h2>
            <button type="button" class="demo-cerrar" (click)="cerrar.emit()" aria-label="Cerrar demo">×</button>
          </div>
          <p>{{ proyecto().descripcion }}</p>
          @if (proyecto().impacto) {
            <p class="p-impacto">{{ proyecto().impacto }}</p>
          }
          <div class="tags">
            @for (t of proyecto().tecnologias; track t) { <span class="tag">{{ t }}</span> }
          </div>
          <p class="demo-nota">Demo recreada con datos ficticios: el sistema real es de uso interno.</p>
        </div>
      </div>
    </div>
  `
})
export class DemoModal {
  readonly proyecto = input.required<Proyecto>();
  readonly cerrar = output<void>();
}
