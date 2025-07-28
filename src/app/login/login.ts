import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import {FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthentificationService } from '../services/authentification';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule,CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  loginForm: FormGroup;
  isLoading = false;
  showErrorPopup = false;
  errorMessage = '';
  
  constructor(private fb: FormBuilder, private authService : AuthentificationService,private router : Router) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(3)]]
    });
  }
  
  onSubmit() {
    this.loginForm.markAllAsTouched();
    
    if (this.loginForm.invalid) {
      if (this.email?.errors?.['required']) {
        this.showFormError('L\'email est obligatoire');
      } else if (this.email?.errors?.['email']) {
        this.showFormError('Veuillez entrer une adresse email valide');
      } else if (this.password?.errors?.['required']) {
        this.showFormError('Le mot de passe est obligatoire');
      } else if (this.password?.errors?.['minlength']) {
        this.showFormError('Le mot de passe doit contenir au moins 3 caractères');
      }
      return;
    }
    
    this.isLoading = true;
    this.showErrorPopup = false;
    
    const { email, password } = this.loginForm.value;
    
    this.authService.login(email, password).subscribe({
      next: () => {
        this.authService.getCurrentUser().subscribe({
          next: (user) => {
            this.isLoading = false;
            localStorage.setItem('user', JSON.stringify(user));
            const firstLogIn=user.firstLogIn;
            console.log("First login: ",firstLogIn);
            console.log("Current  User Data: ", user);
            if(firstLogIn == true){
              console.log("First time logged");
              this.router.navigate(['/changepsw']);
            }
            else{
              if(user.role?.typeRole==='EMP'){
            this.router.navigate(['/dashboard-emp-conge']);}
            else{
            this.router.navigate(['/dashboard-admin-conge']);}

            }
          },
          error: () => {
            this.isLoading = false;
            this.showFormError('Erreur lors de la récupération des données utilisateur');
          }
        });
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = this.getErrorMessage(err);
        this.showErrorPopup = true;
        
        setTimeout(() => this.showErrorPopup = false, 5000);
      }
    });
  }
  
  
  private showFormError(message: string) {
    this.errorMessage = message;
    this.showErrorPopup = true;
    setTimeout(() => this.showErrorPopup = false, 5000);
  }
  
  private getErrorMessage(err: any): string {
    if (err.status === 401) {
      return 'Email ou mot de passe incorrect';
    } else if (err.status === 0) {
      return 'Impossible de se connecter au serveur. Vérifiez votre connexion internet.';
    } else if (err.status === 500) {
      return 'Erreur interne du serveur. Veuillez réessayer plus tard.';
    } else if (err.status === 404) {
      return 'Service indisponible. Veuillez contacter l\'administrateur.';
    } else {
      return err.error?.message || 'Une erreur inattendue est survenue';
    }
  }
  
  
  get email() { return this.loginForm.get('email'); }
  get password() { return this.loginForm.get('password'); }
}
