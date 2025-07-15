import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Poste } from '../models/user';

@Injectable({
  providedIn: 'root'
})
export class PosteService {

  private apiUrl = 'http://localhost:8080/postes';

  constructor(private http: HttpClient) {}

  getPostes(): Observable<Poste[]> {
    return this.http.get<Poste[]>(this.apiUrl);
  }
}
