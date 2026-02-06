import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-boton',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './boton.html',
  styleUrls: ['./boton.css']
})
export class BotonComponent {
  contador = 0;
  isLoading = false;

  incrementar() {
    this.contador++;
  }

  decrementar() {
    if (this.contador > 0) {
      this.contador--;
    }
  }

  resetear() {
    this.contador = 0;
  }

  simularCarga() {
    this.isLoading = true;
    setTimeout(() => {
      this.isLoading = false;
      alert('¡Proceso completado!');
    }, 2000);
  }
}