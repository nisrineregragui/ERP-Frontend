import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';

// Interface matching the backend responses
export interface JourOff {
  libelle: string;
  date?: string;
  jour?: number;  
  mois?: number;  
  type?:string;
}

export interface JourOffDate {
  libelle: string;
  date: string;  // Format: "dd/MM/yyyy"
}

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:8080/JourOff';
  
  constructor(private http: HttpClient) { }
  
  // Get all off days 
  getOffDays(): Observable<JourOff[]> {
    return this.http.get<JourOff[]>(`${this.baseUrl}/all`)
    
  }
  // Get all days in a certain Year
  getOffDaysByYear(year: number): Observable<JourOff[]> {
    return this.http.get<JourOff[]>(`${this.baseUrl}?annee=${year}`)
   
  }
  
  
  updateDate(libelle: string, jour: number, mois: number): Observable<JourOff> {
  return this.http.put<JourOff>(
    `${this.baseUrl}/${libelle}`,
    {},
    {
      params: {
        jour: jour.toString(),
        mois: mois.toString()
      },
      headers: new HttpHeaders({
        'Content-Type': 'application/json'
      })
    }
  );
}
}