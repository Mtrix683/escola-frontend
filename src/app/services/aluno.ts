import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Aluno {
  id: number;
  nome: string;
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AlunoService {

  private apiUrl = 'http://localhost:5287/api/Alunos';

  constructor(private http: HttpClient) {}

  getAlunos(): Observable<Aluno[]> {
    return this.http.get<Aluno[]>(this.apiUrl);
  }

  atualizarAluno(aluno: Aluno): Observable<any> {
    return this.http.put(`${this.apiUrl}/${aluno.id}`, aluno);
  }

  excluirAluno(id: number) {
  return this.http.delete(`${this.apiUrl}/${id}`);
}

criarAluno(aluno: Aluno) {
  return this.http.post(this.apiUrl, aluno);
}

}