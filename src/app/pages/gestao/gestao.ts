import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SerieService } from '../../services/serie';
import { SegmentoService, Segmento } from '../../services/segmento';
import { TurmaService } from '../../services/turma';
import { AlunoService } from '../../services/aluno';
import { MatriculaService } from '../../services/matricula';
import { RouterModule } from '@angular/router';

@Component({
selector: 'app-gestao',
standalone: true,
imports: [CommonModule, FormsModule, RouterModule],
templateUrl: './gestao.html',
styleUrls: ['./gestao.css']
})
export class GestaoComponent {

segmentos:any[]=[]
series:any[]=[]
turmas:any[]=[]
alunos:any[]=[]
matriculas:any[]=[]

novoSegmento = ""

constructor(
private segmentoService: SegmentoService,
private serieService: SerieService,
private turmaService: TurmaService,
private alunoService: AlunoService,
private matriculaService: MatriculaService
){}

ngOnInit(){
this.carregarSegmentos()
this.carregarSeries()
this.carregarTurmas()
this.carregarAlunos()
this.carregarMatriculas()
}

carregarSegmentos(){
this.segmentoService.getSegmentos().subscribe(dados=>{
this.segmentos = dados
})
}

carregarSeries(){
this.serieService.getSeries().subscribe(dados=>{
this.series = dados
})
}

adicionarSegmento(){

const segmento: Segmento = {
  id: 0,
  nome: this.novoSegmento
}

this.segmentoService.criarSegmento(segmento).subscribe(()=>{
this.carregarSegmentos()
this.novoSegmento = ""
})

}

excluirSegmento(id:number){
this.segmentoService.excluirSegmento(id).subscribe(()=>{
this.carregarSegmentos()
})
}

carregarTurmas(){
this.turmaService.getTurmas().subscribe(dados=>{
this.turmas = dados
})
}

carregarAlunos(){
this.alunoService.getAlunos().subscribe(dados=>{
this.alunos = dados
})
}

carregarMatriculas(){
this.matriculaService.getMatriculas().subscribe(dados=>{
this.matriculas = dados
})
}

}