import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Conge } from '../models/conge';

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
  
}
