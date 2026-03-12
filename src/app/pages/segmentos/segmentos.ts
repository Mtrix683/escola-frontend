import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SegmentoService, Segmento } from '../../services/segmento';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-segmentos',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './segmentos.html',
  styleUrls: ['./segmentos.css']
})
export class SegmentosComponent implements OnInit {

  segmentos: Segmento[] = [];

novoSegmento: Segmento = {
  id: 0,
  nome: ''
};

  segmentoSelecionado?: Segmento;

  constructor(private segmentoService: SegmentoService) {}

  ngOnInit(): void {
    this.carregar();
  }

  carregar() {
    this.segmentoService.getSegmentos().subscribe(data => {
      this.segmentos = data;
    });
  }

  novo() {
    this.segmentoSelecionado = {
      id: 0,
      nome: ''
    };
  }

  editar(segmento: Segmento) {
    this.segmentoSelecionado = { ...segmento };
  }

salvar() {

  console.log(this.segmentoSelecionado);

  if (!this.segmentoSelecionado) return;

  if (this.segmentoSelecionado.id === 0) {

    this.segmentoService.criarSegmento(this.segmentoSelecionado)
      .subscribe(() => {
        this.carregar();
        this.segmentoSelecionado = undefined;
      });

  } else {

    this.segmentoService.atualizarSegmento(this.segmentoSelecionado)
      .subscribe(() => {
        this.carregar();
        this.segmentoSelecionado = undefined;
      });

  }

}

  excluir(id: number) {

    if (!confirm("Deseja excluir este segmento?"))
      return;

    this.segmentoService.excluirSegmento(id)
      .subscribe(() => {
        this.carregar();
      });

  }

}
