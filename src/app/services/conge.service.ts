import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Conge } from '../models/conge';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class CongeService {
  private apiUrl = 'http://localhost:8080/conge';

  constructor(private http: HttpClient) {}

  getConges(): Observable<Conge[]> {
    return this.http.get<Conge[]>(this.apiUrl);
  }
  getCongeById(id: number): Observable<Conge[]> {
    return this.http.get<Conge[]>(`${this.apiUrl}/${id}`);
  }

  addConge(conge: Conge): Observable<Conge> {
    return this.http.post<Conge>(this.apiUrl, conge);
  }

  
  deleteConge(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getSolde(userId: number): Observable<{ soldeActuel: number, soldeAttenduFinAnnee: number }> {
  return this.http.get<{ soldeActuel: number, soldeAttenduFinAnnee: number }>(`${this.apiUrl}/solde/${userId}`);
}


  
}

