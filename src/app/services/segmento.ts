import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Segmento {
  id: number;
  nome: string;
}

@Injectable({
  providedIn: 'root'
})
export class SegmentoService {

  private apiUrl = 'http://localhost:5287/api/Segmentos';

  constructor(private http: HttpClient) {}

  getSegmentos(): Observable<Segmento[]> {
    return this.http.get<Segmento[]>(this.apiUrl);
  }

  criarSegmento(segmento: Segmento) {
  return this.http.post(this.apiUrl, {
    nome: segmento.nome
  });
}

  atualizarSegmento(segmento: Segmento) {
    return this.http.put(`${this.apiUrl}/${segmento.id}`, segmento);
  }

  excluirSegmento(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}