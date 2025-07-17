import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
// Potentially import other services if you're making API calls, e.g.,
// import { UserService } from '../../services/user.service'; // Adjust path as needed

@Component({
  selector: 'app-change-password',
  templateUrl: './change-password.html',
  styleUrls: ['./change-password.css'],
  standalone: true,
  imports: [
    FormsModule
  
  ]
})
export class ChangePasswordComponent {
  newPassword: string = '';

  message: string = ''; 
  messageType: 'success' | 'error' | '' = ''; 


  onChangePassword(): void {
    this.message = '';
    this.messageType = '';
    console.log('Change password button clicked!');
    console.log('New password:', this.newPassword);


    setTimeout(() => { 
      this.message = 'Password change attempt processed.';
      this.messageType = 'success'; 
    }, 1000);
  }
}