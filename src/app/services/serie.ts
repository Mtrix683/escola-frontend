import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Serie {
  id: number;
  nome: string;
  segmentoId: number;
}

@Injectable({
  providedIn: 'root'
})
export class SerieService {

  private apiUrl = 'http://localhost:5287/api/Series';

  constructor(private http: HttpClient) {}

  getSeries(): Observable<Serie[]> {
    return this.http.get<Serie[]>(this.apiUrl);
  }

  criarSerie(serie: Serie) {
    return this.http.post(this.apiUrl, serie);
  }

  atualizarSerie(serie: Serie) {
    return this.http.put(`${this.apiUrl}/${serie.id}`, serie);
  }

  excluirSerie(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}