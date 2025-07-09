import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { GestionCongeComponent } from './gestion-conge/gestion-conge';
import { A } from '@angular/cdk/keycodes';
import { AdminTemplateComponent } from './admin-template/admin-template';
import { MatToolbar, MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatDrawer, MatSidenavModule } from '@angular/material/sidenav';
import { MatList, MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, GestionCongeComponent, AdminTemplateComponent,MatToolbarModule,MatButtonModule,MatIconModule,MatSidenavModule,MatListModule,RouterModule,MatCardModule],


  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected title = 'MiniERP';
}
