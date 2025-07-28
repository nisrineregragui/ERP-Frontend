import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

interface LoginRequest {
  email: string;
  motDePass: string;
}
interface User {
  id: number;
  email: string;
  nom: string;
  prenom: string;
  role: {
    id: number;
    typeRole: string;
  };
  firstLogIn: boolean;
}
interface LoginResponse {
  role: string;
  message: string;
}
export interface UserInterface{
  cin?: String,
  dateDeNaissance?: String,
  dateDembauche? : String,
  email: String,
  nom? : String,
  prénom?:String,
  poste? :Poste
}
export interface Poste{
  id : number,
  poste : String,
}


@Injectable({
  providedIn: 'root'
})
export class AuthentificationService {
  private apiUrl = "http://localhost:8080/users";

  constructor(private http: HttpClient) { }

  login(email: string, motDePass: string): Observable<LoginResponse> {
    const body: LoginRequest = { 
      email: email,
      motDePass: motDePass 
    };
    
    return this.http.post<LoginResponse>(`${this.apiUrl}/login`, body, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      },
      withCredentials: true
    });
  }

  getCurrentUser(): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/current`, {
      withCredentials: true
    });
  }

 logout(): Observable<string> {
  return this.http.post(`${this.apiUrl}/logout`, {}, {
    withCredentials: true,
    responseType: 'text'
  });
}

 getProfileUser(): Observable<UserInterface> {
    return this.http.get<UserInterface>(`${this.apiUrl}/current`, {
      withCredentials: true
    });
  }
}
