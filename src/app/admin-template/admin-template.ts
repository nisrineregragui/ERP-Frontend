import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatList, MatListModule } from '@angular/material/list';
import { MatSidenav, MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-admin-template',
  imports: [MatToolbarModule,MatButtonModule,MatIconModule,MatSidenavModule,MatListModule,RouterModule],
  templateUrl: './admin-template.html',
  styleUrl: './admin-template.css'
})
export class AdminTemplateComponent {
  test=false;
  

}
