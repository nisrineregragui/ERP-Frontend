import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Projet{
  id : number;
  titule? : string;
  dateD? : string;
  dateF? : string;
  statut? : string;

}
export interface UserProjet{
  projet: Projet;
  roleDansProjet?: string;
  dateAffectation? : string;
}

@Injectable({
  providedIn: 'root'
})
export class ProjetsByUserIDService {

  BaseURl='http://localhost:8080/user-projects/user-with-roles'

  constructor(private http: HttpClient){}

  getProjetsByUserId(id : number ) : Observable<UserProjet[]>{
    return this.http.get<UserProjet[]>(`${this.BaseURl}/${id}`)

  }  
}
