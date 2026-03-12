import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { SerieService, Serie } from '../../services/serie';
import { SegmentoService, Segmento } from '../../services/segmento';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-series',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './series.html',
  styleUrls: ['./series.css']
})
export class SeriesComponent implements OnInit {

  series: Serie[] = [];
  segmentos: Segmento[] = [];

  serieSelecionada?: Serie;

constructor(
  private matriculaService: MatriculaService,
  private alunoService: AlunoService,
  private turmaService: TurmaService,
  private serieService: SerieService
) {}

  ngOnInit(): void {
    this.carregar();
    this.carregarSegmentos();
  }

  carregar() {
    this.serieService.getSeries().subscribe(data => {
      this.series = data;
    });
  }

  carregarSegmentos() {
    this.segmentoService.getSegmentos().subscribe(data => {
      this.segmentos = data;
    });
  }

  novo() {
    this.serieSelecionada = {
      id: 0,
      nome: '',
      segmentoId: 0
    };
  }

  editar(serie: Serie) {
    this.serieSelecionada = { ...serie };
  }

  salvar() {

    if (!this.serieSelecionada) return;

    if (this.serieSelecionada.id === 0) {

      this.serieService.criarSerie(this.serieSelecionada)
        .subscribe(() => {
          this.carregar();
          this.serieSelecionada = undefined;
        });

    } else {

      this.serieService.atualizarSerie(this.serieSelecionada)
        .subscribe(() => {
          this.carregar();
          this.serieSelecionada = undefined;
        });

    }

  }

  excluir(id: number) {

    if (!confirm("Deseja excluir esta série?"))
      return;

    this.serieService.excluirSerie(id)
      .subscribe(() => {
        this.carregar();
      });

  }

}