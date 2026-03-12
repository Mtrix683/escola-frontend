import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatriculaService, Matricula } from '../../services/matricula';
import { AlunoService, Aluno } from '../../services/aluno';
import { TurmaService, Turma } from '../../services/turma';

@Component({
selector: 'app-matriculas',
standalone: true,
imports: [CommonModule, FormsModule],
templateUrl: './matriculas.html',
styleUrls: ['./matriculas.css']
})
export class MatriculasComponent implements OnInit {

matriculas: Matricula[] = [];
alunos: Aluno[] = [];
turmas: Turma[] = [];
series: Serie[] = [];

matriculaSelecionada?: Matricula;

constructor(
private matriculaService: MatriculaService,
private alunoService: AlunoService,
private turmaService: TurmaService
){}

ngOnInit(): void {

this.carregar();
this.carregarAlunos();
this.carregarTurmas();
this.serieService.getSeries().subscribe(data => {
  this.series = data;
});

}

carregar(){

this.matriculaService.getMatriculas().subscribe(data=>{
this.matriculas = data;
});

}

carregarAlunos(){

this.alunoService.getAlunos().subscribe(data=>{
this.alunos = data;
});

}

carregarTurmas(){

this.turmaService.getTurmas().subscribe(data=>{
this.turmas = data;
});

}


novo(){

this.matriculaSelecionada = {
id:0,
alunoId:0,
turmaId:0
};

}

salvar(){

if(!this.matriculaSelecionada) return;

this.matriculaService.criarMatricula(this.matriculaSelecionada)
.subscribe(()=>{

this.carregar();
this.matriculaSelecionada = undefined;

});

}

excluir(id:number){

if(!confirm("Deseja excluir esta matrícula?"))
return;

this.matriculaService.excluirMatricula(id)
.subscribe(()=>{
this.carregar();
});

}

}