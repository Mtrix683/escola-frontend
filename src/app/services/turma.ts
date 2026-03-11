import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Turma {
id: number;
nome: string;
serieId: number;
}

@Injectable({
providedIn: 'root'
})
export class TurmaService {

private apiUrl = 'http://localhost:5287/api/Turmas';

constructor(private http: HttpClient) {}

getTurmas(): Observable<Turma[]> {

return this.http.get<Turma[]>(this.apiUrl);

}

criarTurma(turma: Turma) {

return this.http.post(this.apiUrl, turma);

}

atualizarTurma(turma: Turma) {

return this.http.put(`${this.apiUrl}/${turma.id}`, turma);

}

excluirTurma(id: number) {

return this.http.delete(`${this.apiUrl}/${id}`);

}

}