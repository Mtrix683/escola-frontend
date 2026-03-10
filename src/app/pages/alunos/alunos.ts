import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AlunoService, Aluno } from '../../services/aluno';

@Component({
  selector: 'app-alunos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './alunos.html',
  styleUrls: ['./alunos.css']
})
export class AlunosComponent implements OnInit {

  alunos: Aluno[] = [];
  alunoSelecionado?: Aluno;

  constructor(private alunoService: AlunoService) {}

  ngOnInit(): void {

    console.log("Chamando API...");

    this.alunoService.getAlunos().subscribe(data => {
      console.log("DADOS DA API:", data);
      this.alunos = data;
    });

  }

  editar(aluno: Aluno) {
    this.alunoSelecionado = { ...aluno };
  }

  salvar() {

    if (!this.alunoSelecionado) return;

    this.alunoService.atualizarAluno(this.alunoSelecionado)
      .subscribe(() => {

        this.ngOnInit();
        this.alunoSelecionado = undefined;

      });

  }

}