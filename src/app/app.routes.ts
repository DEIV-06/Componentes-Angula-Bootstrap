import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { ModalComponent } from './modal/modal';
import { BotonComponent } from './boton/boton';
import { AccordionComponent } from './accordion/accordion';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'modal', component: ModalComponent },
  { path: 'boton', component: BotonComponent },
  { path: 'accordion', component: AccordionComponent },
  { path: '**', redirectTo: '' }
];