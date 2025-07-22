import { Component, OnInit } from '@angular/core';
import { Conge } from '../models/conge';
import { ActivatedRoute } from '@angular/router';
import { CongeService } from '../services/conge.service';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-g-conge',
  standalone: true,
  imports: [CommonModule, NgxDatatableModule],
  templateUrl: './g-conge.html',
  styleUrls: ['./g-conge.css'] 
})
export class GConge implements OnInit {
  conges: any[] = [];
  role: string = '';
  name: string = '';

  columns = [
    { name: 'ID', prop: 'id' },
    { name: 'Date Début', prop: 'dateD' },
    { name: 'Date Fin', prop: 'dateF' },
    { name: 'Raison Employé', prop: 'raisonE' },
    { name: 'Raison RH', prop: 'raisonRH' },
    { name: 'Statut', prop: 'status' },
    { name: 'Durée Totale', prop: 'dureeT' },
    { name: 'Durée Consommée', prop: 'dureeConsome' },
    { name: 'Nom Utilisateur', prop: 'nomUtilisateur' }
  ];

  constructor(
    private route: ActivatedRoute,
    private congeService: CongeService
  ) {}

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      this.role = user.role?.typeRole || '';
      this.name = user.prénom || '';
      this.loadCongById(user.id);
    }
  }

  loadCongById(id: number): void {
    this.congeService.getCongeById(id).subscribe({
      next: (data) => {
        this.conges = data.map((conge: any) => ({
          ...conge,
          nomUtilisateur: `${conge.user?.nom || ''} ${conge.user?.prénom || ''}`
        }));
        console.log('✅ Données transformées :', this.conges);
      },
      error: (err) => {
        console.error('❌ Erreur API:', err);
      }
    });
  }
}
