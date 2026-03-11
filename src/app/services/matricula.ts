import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Matricula {

id:number;
alunoId:number;
turmaId:number;

}

@Injectable({
providedIn:'root'
})
export class MatriculaService{

private apiUrl = 'http://localhost:5287/api/Matriculas';

constructor(private http:HttpClient){}

getMatriculas():Observable<Matricula[]>{

return this.http.get<Matricula[]>(this.apiUrl);

}

criarMatricula(matricula:Matricula){

return this.http.post(this.apiUrl,matricula);

}

atualizarMatricula(matricula:Matricula){

return this.http.put(`${this.apiUrl}/${matricula.id}`,matricula);

}

excluirMatricula(id:number){

return this.http.delete(`${this.apiUrl}/${id}`);

}

}