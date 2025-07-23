import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
export interface CongeEnCoursDTO {
  dateD: string;
  dateF: string;
}
export interface CongeStats {
  total: number;
  enAttente: number;
  accepte: number;
  refuse: number;
  totalJoursConsommes: number;
  parMois: {[key:string]:number };
  parEmployeCurrentYear: { [key: string]: number };
  enCours: number;
  employesConcerneAnnee: number;
  congeRestantParEmploye: { [key: string]: number };
  employesEnCongesEnCours:{[key:number]:CongeEnCoursDTO[]}
}

@Injectable({
  providedIn: 'root'
})
export class AdminDashboardCongeService {
  
  baseURL = 'http://localhost:8080/conge/stats/';

  constructor(private http: HttpClient) {}
  
  getCongeStats(year?: number): Observable<CongeStats> {
    const url = year ? `${this.baseURL}?year=${year}` : this.baseURL;
    return this.http.get<CongeStats>(url);
  }
}