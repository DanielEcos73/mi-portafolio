import { Component, computed, signal } from '@angular/core';
import { PROYECTOS, Categoria, Proyecto } from '../../data/portafolio.data';
import { ProyectoCard } from '../proyecto-card/proyecto-card';
import { DemoModal } from '../demo-modal/demo-modal';

type Filtro = 'todos' | 'demos' | Categoria;

@Component({
  selector: 'app-proyectos',
  imports: [ProyectoCard, DemoModal],
  templateUrl: './proyectos.html',
  styleUrl: './proyectos.css'
})
export class Proyectos {
  readonly filtros: { valor: Filtro; etiqueta: string }[] = [
    { valor: 'todos', etiqueta: 'Todos' },
    { valor: 'demos', etiqueta: 'Con demo' },
    { valor: 'auto', etiqueta: 'Automatización' },
    { valor: 'web', etiqueta: 'Desarrollo web' },
    { valor: 'datos', etiqueta: 'Datos' },
    { valor: 'gestion', etiqueta: 'Gestión' }
  ];

  readonly filtro = signal<Filtro>('todos');
  readonly demoActiva = signal<Proyecto | null>(null);

  readonly proyectos = computed(() => this.filtrar(this.filtro()));

  contar(f: Filtro): number {
    return this.filtrar(f).length;
  }

  private filtrar(f: Filtro): Proyecto[] {
    if (f === 'todos') return PROYECTOS;
    if (f === 'demos') return PROYECTOS.filter(p => !!p.video);
    return PROYECTOS.filter(p => p.categorias.includes(f));
  }
}
