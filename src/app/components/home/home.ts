import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CERTIFICACIONES, METRICAS, PROYECTOS, TECH_STACK, Certificacion, Proyecto } from '../../data/portafolio.data';
import { ProyectoCard } from '../proyecto-card/proyecto-card';
import { DemoModal } from '../demo-modal/demo-modal';

@Component({
  selector: 'app-home',
  imports: [RouterLink, ProyectoCard, DemoModal],
  templateUrl: './home.html',
  styleUrl: './home.css',
  host: { '(document:keydown.escape)': 'cerrarModal()' }
})
export class Home {
  readonly techStack = TECH_STACK;
  readonly certificaciones = CERTIFICACIONES;
  readonly metricas = METRICAS;
  readonly destacados = PROYECTOS.filter(p => p.destacado);
  readonly certificadoActivo = signal<Certificacion | null>(null);
  readonly demoActiva = signal<Proyecto | null>(null);

  abrirModal(cert: Certificacion): void {
    this.certificadoActivo.set(cert);
  }

  cerrarModal(): void {
    this.certificadoActivo.set(null);
  }
}
