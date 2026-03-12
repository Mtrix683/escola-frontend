import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlunoService, Aluno } from '../../services/aluno';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-alunos',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './alunos.html',
  styleUrls: ['./alunos.css']
})
export class AlunosComponent implements OnInit {

  alunos: Aluno[] = [];
  alunoSelecionado?: Aluno;

  constructor(private alunoService: AlunoService) {}

  ngOnInit(): void {
    this.carregar();
  }

  carregar() {
    this.alunoService.getAlunos().subscribe(data => {
      this.alunos = data;
    });
  }

  novo() {
    this.alunoSelecionado = {
      id: 0,
      nome: '',
      email: ''
    };
  }

  editar(aluno: Aluno) {
    this.alunoSelecionado = { ...aluno };
  }

  salvar() {

    if (!this.alunoSelecionado) return;

    // NOVO
    if (this.alunoSelecionado.id === 0) {

      this.alunoService.criarAluno(this.alunoSelecionado)
        .subscribe(() => {
          this.carregar();
          this.alunoSelecionado = undefined;
        });

    }

    // EDITAR
    else {

      this.alunoService.atualizarAluno(this.alunoSelecionado)
        .subscribe(() => {
          this.carregar();
          this.alunoSelecionado = undefined;
        });

    }

  }

  excluir(id: number) {

    if (!confirm("Deseja excluir este aluno?"))
      return;

    this.alunoService.excluirAluno(id)
      .subscribe(() => {
        this.carregar();
      });

  }

}