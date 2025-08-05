import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface Role {
  id: number;
  typeRole: string; 
}
export interface Poste {
  id: number;
  poste: string; 
}

export interface User {
  id: number;
  nom: string;
  prénom?: string;
  email: string;
  cin?: string;
  motDePass: string;
  dateDembauche?: string;      
  dateDeNaissance?: string;    
  firstLogIn?: boolean;
  poste?: Poste;
  role?: Role;
}
export interface DemandeSupport {
  id: number;
  refDemandeInitiale: number;
  description: string;
  dateDemande: string;           
  dateAffectation: string | null;
  dateConfirmation: string | null;
  feedback: string | null;
  satisfaction:number | null;
  statut: string | null;           
  employe: User;
  technicien: User | null;
}
@Injectable({
  providedIn: 'root'
})

export class DemandeSupportService {
   
baseURL='http://localhost:8080/demandes'

  constructor(private http:HttpClient){}

   getDemandeSupportById(id: number): Observable<DemandeSupport[]> {
    return this.http.get<DemandeSupport[]>(`${this.baseURL}/user/${id}`);
  }

  setFeedBack(feedback: string, id: number): Observable<DemandeSupport> {
  return this.http.put<DemandeSupport>(`${this.baseURL}/${id}/feedback`, feedback);
}
  

createDemande(demande: Partial<DemandeSupport>): Observable<DemandeSupport> {
    return this.http.post<DemandeSupport>(this.baseURL, demande);
  }

  relancerDemande(id: number): Observable<DemandeSupport> {
    return this.http.post<DemandeSupport>(`${this.baseURL}/relancer/${id}`, null);
  }

  getAll(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseURL}`);
  }

  getAllRh(): Observable<any[]> {
    return this.http.get<any[]>(`${this.baseURL}/all`);
  }

  accepterDemande(id: number, technicienId: number): Observable<string> {
    return this.http.put(`${this.baseURL}/${id}/accepter?technicienId=${technicienId}`, {}, { responseType: 'text' });
  }

  setSatisfaction(satisfaction: number, id: number): Observable<DemandeSupport> {
  return this.http.put<DemandeSupport>(`${this.baseURL}/${id}/satisfaction`, satisfaction);
}

terminerDemande(id: number): Observable<DemandeSupport> {
  return this.http.post<DemandeSupport>(`${this.baseURL}/terminer/${id}`, null);
}


}
