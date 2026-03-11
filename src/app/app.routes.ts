import { Routes } from '@angular/router';
import { AlunosComponent } from './pages/alunos/alunos';
import { InstrucoesComponent } from './pages/instrucoes/instrucoes';
import { SegmentosComponent } from './pages/segmentos/segmentos';
import { SeriesComponent } from './pages/series/series';
import { TurmasComponent } from './pages/turmas/turmas';
import { MatriculasComponent } from './pages/matriculas/matriculas';

export const routes: Routes = [

{ path: '', component: InstrucoesComponent },

{ path: 'alunos', component: AlunosComponent },

{ path: 'segmentos', component: SegmentosComponent },

{ path: 'series', component: SeriesComponent },

{ path: 'turmas', component: TurmasComponent },

{ path: 'matriculas', component: MatriculasComponent }

];