import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Charge } from '../models/charge';

@Injectable({
  providedIn: 'root'
})
export class ChargeService {
  private apiUrl = 'http://localhost:8080/charge';

  constructor(private http: HttpClient) {}

  getAllCharges(): Observable<Charge[]> {
    return this.http.get<Charge[]>(this.apiUrl);
  }

  getChargeById(id: number): Observable<Charge> {
    return this.http.get<Charge>(`${this.apiUrl}/${id}`);
  }

  create(formData: FormData): Observable<Charge> {
    return this.http.post<Charge>(this.apiUrl, formData);
  }

  update(id: number, formData: FormData): Observable<any> {
    return this.http.post(`${this.apiUrl}/${id}`, formData);
  }
  

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
