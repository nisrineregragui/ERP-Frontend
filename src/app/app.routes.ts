import { Routes } from '@angular/router';
import { GestionCongeComponent } from './gestion-conge/gestion-conge';
import { LoginComponent } from './login/login';


export const routes: Routes = [
    {path : "GestionConge", component : GestionCongeComponent},
    {path : "", component : GestionCongeComponent},
    {path : "Login", component : LoginComponent},
    

];
