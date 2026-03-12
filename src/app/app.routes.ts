import { Routes } from '@angular/router';

import { GestaoComponent } from './pages/gestao/gestao';
import { SegmentosComponent } from './pages/segmentos/segmentos';
import { SeriesComponent } from './pages/series/series';
import { TurmasComponent } from './pages/turmas/turmas';
import { AlunosComponent } from './pages/alunos/alunos';
import { MatriculasComponent } from './pages/matriculas/matriculas';

export const routes: Routes = [

{ path: '', component: GestaoComponent },

{ path: 'segmentos', component: SegmentosComponent },

{ path: 'series', component: SeriesComponent },

{ path: 'turmas', component: TurmasComponent },

{ path: 'alunos', component: AlunosComponent },

{ path: 'matriculas', component: MatriculasComponent }

];