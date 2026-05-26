import { Routes } from '@angular/router';
import { DoctoresComponent } from './components/doctores/doctores';
import { CitasComponent } from './components/citas/citas';

export const routes: Routes = [
  { path: '', redirectTo: 'doctores', pathMatch: 'full' },
  { path: 'doctores', component: DoctoresComponent },
  { path: 'citas', component: CitasComponent },
];