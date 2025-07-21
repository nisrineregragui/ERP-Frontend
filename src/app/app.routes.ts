

import { Routes } from '@angular/router';
import { GestionCongeComponent } from './gestion-conge/gestion-conge';
import { LoginComponent } from './login/login';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout';
import { Users } from './users/users';
import { Error404Component } from './error404/error404';
import { ChangePasswordComponent } from './change-password/change-password';
import { GConge } from './g-conge/g-conge';
import { ProjetComponent } from './projet/projet';

export const routes: Routes = [
  { 
    path: '', 
    component: LoginComponent 
  },
  { 
    path: 'login', 
    component: LoginComponent 
  },
  { 
    path: 'changepsw', 
    component: ChangePasswordComponent
  },
  {
    path: 'conge',
    component: GConge
  },
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      { path: 'gestion-conge', component: GestionCongeComponent },
      {path : "listeEmp", component : Users},
      {path : "projets", component :ProjetComponent},
      
    ]
  },
  
  { path: 'error404', component: Error404Component },
  { path: '**', redirectTo: 'error404' }



];    
