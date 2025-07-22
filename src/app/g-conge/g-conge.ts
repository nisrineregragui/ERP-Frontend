import { Component, OnInit } from '@angular/core';
import { Conge } from '../models/conge';
import { ActivatedRoute } from '@angular/router';
import { CongeService } from '../services/conge.service';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
@Component({
  selector: 'app-g-conge',
  standalone: true,
  imports: [NgxDatatableModule],
  templateUrl: './g-conge.html',
  styleUrl: './g-conge.css'
})
export class GConge implements OnInit {
  conge: Conge | null = null;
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
    { name: 'Nom Utilisateur', prop: 'user.nom' } 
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
      
      const id = Number(this.route.snapshot.paramMap.get('id'));
      if (id) {
        this.loadCongById(id); 
      } else {
        console.warn('ID introuvable dans l’URL');
      }
    }
  }
  
  
  loadCongById(id :number) :void{
    if (id) {
      this.congeService.getCongeById(id).subscribe({
        next: (data) => {
          (data as any).nomUtilisateur = data.user?.nom + ' ' + data.user?.prénom;
          this.conge = data;
        },
        error: (err) => {
          console.error('Erreur lors du chargement du congé', err);
        }
      });
    }
  }

}