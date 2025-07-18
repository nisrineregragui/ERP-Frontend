import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { Router, RouterModule } from '@angular/router';
import { AuthentificationService } from '../../services/authentification';

@Component({
  selector: 'app-admin-layout',
  imports: [MatToolbarModule,MatButtonModule,MatIconModule,MatSidenavModule,MatListModule,RouterModule,CommonModule],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.css'
})
export class AdminLayoutComponent {
  constructor(private authService: AuthentificationService,private router: Router){}
  role: string | null = null;
  name: string | null=null;
  
  ngOnInit() {
    if (typeof window !== 'undefined') {
       const user = JSON.parse(localStorage.getItem('user') || '{}');
       this.role = user.role?.typeRole;
       this.name= user.prénom;
    }
    }
    

logout(): void {
  this.authService.logout().subscribe({
    next: () => {
      console.log('Logout success response received');
      localStorage.clear();
      console.log('LocalStorage Cleared');
      this.router.navigate(['/login']);
    },
    error: (err) => {
      console.error('Erreur lors de la déconnexion:', err);
    }
    
  });
}

  
}
