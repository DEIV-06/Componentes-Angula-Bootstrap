import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-accordion',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './accordion.html',
  styleUrls: ['./accordion.css']
})
export class AccordionComponent {
  panelAbierto: number | null = null;
  
  faqItems = [
    {
      pregunta: '¿Qué es Angular?',
      respuesta: 'Angular es un framework de desarrollo web creado por Google. Permite crear aplicaciones web dinámicas y escalables utilizando TypeScript.'
    },
    {
      pregunta: '¿Qué es Bootstrap?',
      respuesta: 'Bootstrap es un framework CSS que proporciona componentes y estilos predefinidos para crear interfaces web responsive y atractivas de forma rápida.'
    },
    {
      pregunta: '¿Por qué usar componentes?',
      respuesta: 'Los componentes permiten dividir la interfaz en piezas reutilizables, facilitando el mantenimiento, la escalabilidad y la organización del código.'
    }
  ];

  togglePanel(index: number) {
    if (this.panelAbierto === index) {
      this.panelAbierto = null;
    } else {
      this.panelAbierto = index;
    }
  }

  isPanelOpen(index: number): boolean {
    return this.panelAbierto === index;
  }
}