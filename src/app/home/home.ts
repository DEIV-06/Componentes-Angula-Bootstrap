import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './home.html',
  styleUrls: ['./home.css']
})
export class HomeComponent {
  componentes = [
    {
      titulo: 'Modal',
      descripcion: 'Ventanas emergentes superpuestas sobre el contenido principal',
      icono: 'bi-window',
      ruta: '/modal',
      color: 'primary'
    },
    {
      titulo: 'Botones',
      descripcion: 'Elementos interactivos con diferentes estilos y estados',
      icono: 'bi-hand-index',
      ruta: '/boton',
      color: 'success'
    },
    {
      titulo: 'Accordion',
      descripcion: 'Paneles desplegables para organizar contenido de forma compacta',
      icono: 'bi-list-nested',
      ruta: '/accordion',
      color: 'warning'
    }
  ];
}