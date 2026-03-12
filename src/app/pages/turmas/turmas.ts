import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { TurmaService, Turma } from '../../services/turma';
import { SerieService, Serie } from '../../services/serie';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-turmas',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './turmas.html',
  styleUrls: ['./turmas.css']
})
export class TurmasComponent implements OnInit {

turmas: Turma[] = [];
series: Serie[] = [];

turmaSelecionada?: Turma;

constructor(
private turmaService: TurmaService,
private serieService: SerieService
) {}

ngOnInit(): void {

this.carregar();
this.carregarSeries();

}

carregar() {

this.turmaService.getTurmas().subscribe(data => {

this.turmas = data;

});

}

carregarSeries() {

this.serieService.getSeries().subscribe(data => {

this.series = data;

});

}

novo() {

this.turmaSelecionada = {

id: 0,
nome: '',
serieId: 0

};

}

editar(turma: Turma) {

this.turmaSelecionada = { ...turma };

}

salvar() {

if (!this.turmaSelecionada) return;

if (this.turmaSelecionada.id === 0) {

this.turmaService.criarTurma(this.turmaSelecionada)
.subscribe(() => {

this.carregar();
this.turmaSelecionada = undefined;

});

}

else {

this.turmaService.atualizarTurma(this.turmaSelecionada)
.subscribe(() => {

this.carregar();
this.turmaSelecionada = undefined;

});

}

}

excluir(id: number) {

if (!confirm("Deseja excluir esta turma?")) return;

this.turmaService.excluirTurma(id)
.subscribe(() => {

this.carregar();

});

}

}