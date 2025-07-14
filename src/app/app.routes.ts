import { Routes } from '@angular/router';
import { GestionCongeComponent } from './gestion-conge/gestion-conge';
import { Users } from './users/users';


export const routes: Routes = [
    {path : "GestionConge", component : GestionCongeComponent},
    {path : "", component : GestionCongeComponent},
    {path : "listeEmp", component : Users}
    

];
