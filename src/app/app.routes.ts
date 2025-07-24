
import { Routes } from '@angular/router';
import { GestionCongeComponent } from './gestion-conge/gestion-conge';
import { LoginComponent } from './login/login';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout';
import { Users } from './users/users';
import { Error404Component } from './error404/error404';
import { ChangePasswordComponent } from './change-password/change-password';
import { ProjetComponent } from './projet/projet';
import { GConge } from './g-conge/g-conge';
import { DashboardAdminCongeComponent } from './dashboard-admin-conge/dashboard-admin-conge';
import { ChargeComponent } from './charge/charge';
<<<<<<< HEAD
import { ProjetRH } from './projet-rh/projet-rh';
import { ProduitComponant } from './produit/produit';
=======
import { DashboardEmpCongeComponent } from './dashboard-emp-conge/dashboard-emp-conge';
import { Dashboard } from './dashboard/dashboard';
>>>>>>> 63a34d9ffdeb1a5fa7ff516005199d9fbf7fbabd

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
    path: '',
    component: AdminLayoutComponent,
    children: [
      {path: 'gestion-conge', component: GestionCongeComponent },
      {path : "listeEmp", component : Users},
      {path : "projets", component :ProjetComponent},
      {path: 'conge', component: GConge},
      {path: 'dashboard-admin-conge', component:DashboardAdminCongeComponent},
<<<<<<< HEAD
      
      {path : 'charges', component: ChargeComponent},
      {path : 'projectsR', component: ProjetRH},
      {path : 'produit', component: ProduitComponant},
=======
      {path : 'charges', component: ChargeComponent},
      {path : 'dashboard-emp-conge', component: DashboardEmpCongeComponent},
      {path: 'dash', component: Dashboard},
      {path : 'dashboard-emp-conge', component: DashboardEmpCongeComponent}
>>>>>>> 63a34d9ffdeb1a5fa7ff516005199d9fbf7fbabd

    ]
  },
  
  { path: 'error404', component: Error404Component },
  { path: '**', redirectTo: 'error404' }


];    
