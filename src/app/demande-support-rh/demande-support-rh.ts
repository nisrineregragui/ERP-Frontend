import { Component } from '@angular/core';
import { DemandeSupportService } from '../services/demande-support-service';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
@Component({
  selector: 'app-demande-support-rh',
  imports: [NgxDatatableModule,CommonModule],
  templateUrl: './demande-support-rh.html',
  styleUrl: './demande-support-rh.css'
})
export class DemandeSupportRh {
  demandes: any[] = [];
  grouped: any[] = [];


  constructor(private demandeService: DemandeSupportService) {}


  ngOnInit(): void {
     this.demandeService.getAllRh().subscribe(data => {
        this.demandes = data.map(d => ({
          ...d,
          groupBy: d.refDemandeInitiale || d.id
  }));
});

  }
}
