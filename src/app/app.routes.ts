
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
import { ProjetRH } from './projet-rh/projet-rh';
import { ProduitComponant } from './produit/produit';

import { DashboardEmpCongeComponent } from './dashboard-emp-conge/dashboard-emp-conge';
import { Dashboard } from './dashboard/dashboard';
import { DashbordProjet } from './dashbord-projet/dashbord-projet';
import { ProfileComponent } from './profile/profile';
import { DemandeSupportEmpComponent } from './demande-support-emp/demande-support-emp';
import { DemandeSupportTech } from './demande-support-tech/demande-support-tech';
import { DemandeSupportRh } from './demande-support-rh/demande-support-rh';
import { ClientCompenenat } from './client/client';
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
  {path: 'profile', component: ProfileComponent},
  {
    path: '',
    component: AdminLayoutComponent,
    children: [
      {path: 'gestion-conge', component: GestionCongeComponent },
      {path : "listeEmp", component : Users},
      {path : "projets", component :ProjetComponent},
      {path: 'conge', component: GConge},
      {path: 'dashboard-admin-conge', component:DashboardAdminCongeComponent},
      
      {path : 'charges', component: ChargeComponent},
      {path : 'projectsR', component: ProjetRH},
      {path : 'produit', component: ProduitComponant},
      {path : 'dashboard-emp-conge', component: DashboardEmpCongeComponent},
      {path: 'dash', component: Dashboard},
      {path: 'dashproject', component: DashbordProjet},
      {path: 'dashboardFinancier',
      loadComponent: () => import('./dashboard-financier/dashboard-financier').then(m => m.DashboardFinancierComponent)},
      {path: 'demande-support', component: DemandeSupportEmpComponent},
      {path: 'demandes', component: DemandeSupportTech},
      {path: 'demandeHistorique', component: DemandeSupportRh},
      {path: 'clients', component:ClientCompenenat}
    ]
  },
  
  { path: 'error404', component: Error404Component },
  { path: '**', redirectTo: 'error404' },
 

];    
