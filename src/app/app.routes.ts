import { Routes } from '@angular/router';
import { AlunosComponent } from './pages/alunos/alunos';
import { InstrucoesComponent } from './pages/instrucoes/instrucoes';

export const routes: Routes = [
  { path: '', component: InstrucoesComponent },
  { path: 'alunos', component: AlunosComponent }
];