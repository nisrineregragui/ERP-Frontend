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

 uploadCharge(file: File, montant: number, typeChargeId: number): Observable<any> {
    const formData = new FormData();
    formData.append('image', file);
    formData.append('montant', montant.toString());
    formData.append('typeChargeId', typeChargeId.toString());

    return this.http.post(`${this.apiUrl}/upload`, formData);
  }

  updateCharge(id: number, file: File | null, montant: number, typeChargeId: number): Observable<Charge> {
    const formData = new FormData();
    if (file) {
      formData.append('image', file);
    }
    formData.append('montant', montant.toString());
    formData.append('typeChargeId', typeChargeId.toString());

    return this.http.put<Charge>(`${this.apiUrl}/${id}`, formData);
  }
  

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
