
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable, catchError, map, throwError } from 'rxjs';

export interface User {
  id: number;
  nom: string;
  prénom: string;
  email?: string;
}

export interface Conge {
  id: number;
  dateD: string; 
  dateF: string;
  status: string;
  raisonE: string;
  raisonRH: string;
  user: User;   
}

@Injectable({
  providedIn: 'root'
})
export class CongeService {  
  private apiUrl = 'http://localhost:8080/conge';

  constructor(private http: HttpClient) { }

  getAllConges(): Observable<Conge[]> {
    return this.http.get<Conge[]>(`${this.apiUrl}/all`).pipe(
      map((conges) => 
        conges.map(c => ({
          id: c.id,
          dateD: c.dateD,
          dateF: c.dateF,
          status: c.status,
          raisonE: c.raisonE,
          raisonRH: c.raisonRH,
          user: {
            id: c.user.id,
            nom: c.user.nom,
            prénom: c.user.prénom,
            email: c.user.email  
          }
        }))
      )
    );
  }


  updateCongeStatus(id: number, status: string, raisonrh: string): Observable<string> {
    const url = `${this.apiUrl}/${id}/reponse`;
    const body = { status, raisonrh };
    
    return this.http.post(url, body, { 
      responseType: 'text'
    }).pipe(
      catchError(error => {
        if (error.status === 404) {
          return throwError(() => 'Leave request not found');
        }
        return throwError(() => {
          if (typeof error.error === 'string') {
            return error.error;
          } else if (error.message) {
            return error.message;
          }
          return 'An unknown error occurred';
        });
      })
    );
  }
}
