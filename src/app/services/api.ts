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
      .pipe(
        catchError(this.handleError)
      );
  }


  getDaysByYear(year: number): Observable<JourOffDate[]> {
    return this.http.get<JourOffDate[]>(`${this.baseUrl}?annee=${year}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  
  updateDay(libelle: string, dayNumber: number): Observable<JourOff> {
    return this.http.put<JourOff>(
      `${this.baseUrl}/${libelle}`, 
      dayNumber,  // Sends the number directly as request body
      {
        headers: new HttpHeaders({
          'Content-Type': 'application/json'
        })
      }
    ).pipe(
      catchError(this.handleError)
    );
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred!';
    if (error.error instanceof ErrorEvent) {
      errorMessage = `Client error: ${error.error.message}`;
    } else {
      errorMessage = `Server error (${error.status}): ${error.message}`;
      if (error.error?.message) {
        errorMessage += ` - ${error.error.message}`;
      }
    }
    console.error('API Error:', error);
    return throwError(() => new Error(errorMessage));
  }
}