import { Component } from '@angular/core';
import { DemandeSupportService } from '../services/demande-support-service';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-demande-support-tech',
  imports: [NgxDatatableModule,],
  templateUrl: './demande-support-tech.html',
  styleUrl: './demande-support-tech.css'
})
export class DemandeSupportTech {
  demandes: any[] = [];
  technicienId!: number;

  constructor(private demandeService: DemandeSupportService) {}

  ngOnInit(): void {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.technicienId = user.id;

    this.loadDemandes();
  }

  loadDemandes() {
    this.demandeService.getAll().subscribe(data => {
      this.demandes = data;
    });
  }

  accepter(demande: any) {
    this.demandeService.accepterDemande(demande.id, this.technicienId).subscribe({
      next: () => {
        alert('Demande acceptée');
        this.loadDemandes();
      },
      error: (err) => {
        alert('Erreur : ' + err.error);
      }
    });
  }

  isAccepterDisabled(demande: any): boolean {
    return demande.technicien !== null;
  }
}
