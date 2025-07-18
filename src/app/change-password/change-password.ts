import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { UserService } from '../services/user.service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.html',
  styleUrls: ['./change-password.css'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    HttpClientModule
  ]
})
export class ChangePasswordComponent {

  newPassword: string = '';
  message: string = '';
  messageType: 'success' | 'error' | '' = '';
  userId : number = 0;

  ngOnInit() {
    if (typeof window !== 'undefined') {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      this.userId = user.id;
    }
    
  }

  
    constructor(private userService: UserService,private router :Router
  ) {}

  onChangePassword(): void {
    this.message = '';
    this.messageType = '';

    if (!this.newPassword) {
      this.message = 'Le mot de passe est requis.';
      this.messageType = 'error';
      return;
    }

    this.userService.changePassword(this.userId, this.newPassword).subscribe({
      next: (response) => {
        this.message = 'Mot de passe modifié avec succès !';
        this.messageType = 'success';
        this.router.navigate(['/login']);

      },
      error: (err) => {
        console.error(err);
        this.message = 'Erreur lors du changement de mot de passe.';
        this.messageType = 'error';
      }
    });
  }
}
