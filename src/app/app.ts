import { Component, LOCALE_ID } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { GestionCongeComponent } from './gestion-conge/gestion-conge';
import { A } from '@angular/cdk/keycodes';
import { MatToolbar, MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { MatDrawer, MatSidenavModule } from '@angular/material/sidenav';
import { MatList, MatListModule } from '@angular/material/list';
import { MatCardModule } from '@angular/material/card';
import { MatFormField } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatNativeDateModule } from '@angular/material/core';
import { MatDatepicker } from '@angular/material/datepicker';
import { EditDateDialogComponent } from './edit-date-dialog/edit-date-dialog';
import localeFr from '@angular/common/locales/fr';
import { registerLocaleData } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { HttpClientModule } from '@angular/common/http';
import { GConge } from './g-conge/g-conge';
import { ChargeComponent } from './charge/charge';
import { NgxEchartsModule } from 'ngx-echarts';
import { Dashboard } from './dashboard/dashboard';
import { DemandeSupportTech } from './demande-support-tech/demande-support-tech';
import { DemandeSupportRh } from './demande-support-rh/demande-support-rh';
import { ClientCompenenat } from './client/client';
import { NgChartsModule } from 'ng2-charts';
import { DemandeSupportEmpComponent } from './demande-support-emp/demande-support-emp';
registerLocaleData(localeFr);
@Component({
  selector: 'app-root',
  imports: [DemandeSupportEmpComponent,NgChartsModule,ClientCompenenat,DemandeSupportRh,DemandeSupportTech, RouterOutlet,Dashboard,NgxEchartsModule,ChargeComponent,MatToolbarModule,MatButtonModule,MatIconModule,MatSidenavModule,MatListModule,RouterModule,MatCardModule,MatSelectModule,MatNativeDateModule,GConge],


  templateUrl: './app.html',
  styleUrl: './app.css',
  providers: [
    { provide: LOCALE_ID, useValue: 'fr-FR' } //xx
  ]
})
export class App {
  protected title = 'MiniERP';
}
