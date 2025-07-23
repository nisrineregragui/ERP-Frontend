import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TypeCharge } from '../models/charge';

@Injectable({ providedIn: 'root' })
export class TypeChargeService {
  private url = 'http://localhost:8080/typeCharge';

  constructor(private http: HttpClient) {}

  getAll(): Observable<TypeCharge[]> {
    return this.http.get<TypeCharge[]>(this.url);
  }
}
