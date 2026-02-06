import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-modal',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './modal.html',
  styleUrls: ['./modal.css']
})
export class ModalComponent {
  isModalOpen = false;
  isModalCentrado = false;
  isModalGrande = false;

  openModal() {
    this.isModalOpen = true;
    document.body.classList.add('modal-open');
  }

  closeModal() {
    this.isModalOpen = false;
    document.body.classList.remove('modal-open');
  }

  openModalCentrado() {
    this.isModalCentrado = true;
    document.body.classList.add('modal-open');
  }

  closeModalCentrado() {
    this.isModalCentrado = false;
    document.body.classList.remove('modal-open');
  }

  openModalGrande() {
    this.isModalGrande = true;
    document.body.classList.add('modal-open');
  }

  closeModalGrande() {
    this.isModalGrande = false;
    document.body.classList.remove('modal-open');
  }
}