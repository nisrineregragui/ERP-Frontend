

import { Routes } from '@angular/router';
import { GestionCongeComponent } from './gestion-conge/gestion-conge';
import { LoginComponent } from './login/login';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout';
import { Users } from './users/users';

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
    path: '',
    component: AdminLayoutComponent,
    children: [
      { path: 'gestion-conge', component: GestionCongeComponent },
      {path : "listeEmp", component : Users},
      
    ]
  },


];    
