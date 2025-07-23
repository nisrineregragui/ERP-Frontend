import { Component, OnInit } from '@angular/core';
import { CongeService } from '../services/conge.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


export interface Conge {
  id: number;
  dateD: string; 
  dateF: string;
  status: string;
  raisonE: string;
  raisonRH: string;    
}
@Component({
  selector: 'app-dashboard-emp-conge',
  imports: [CommonModule,FormsModule],
  templateUrl: './dashboard-emp-conge.html',
  styleUrl: './dashboard-emp-conge.css'
})
export class DashboardEmpCongeComponent implements OnInit{
  constructor(private congeService:CongeService ){}
  
  id: number | null = null;
  conges: Conge[] = []; 
  size: number | null=null;
  congesApprouves: number = 0;
  congesRefuses: number = 0;
  congesEnAttente: number = 0;
  filteredDemandes: any[] = [];
  selectedStatus = 'all';
  currentPage = 1;
  itemsPerPage = 10;
  
  
  ngOnInit(): void {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.id = user.id;
    
    console.log("M TESTING THE USER ID:", this.id);
    
    if (this.id !== null) {
      this.congeService.getCongeById(this.id).subscribe({
        next: (data:any) => {
          this.conges = Array.isArray(data)
          ? data.map(c => ({
            id: c.id,
            dateD: c.dateD,
            dateF: c.dateF,
            status: c.status,
            raisonE: c.raisonE,
            raisonRH: c.raisonRH
          }))
          : [{
            id: data.id,
            dateD: data.dateD,
            dateF: data.dateF,
            status: data.status,
            raisonE: data.raisonE,
            raisonRH: data.raisonRH
          }];

          this.loadCongeData();
          
          
        },
        error: (err) => {
          console.error('Erreur lors du chargement des congés', err);
        }
      });
    }
    
    this.size=this.conges.length;
    
  }
  
  loadCongeData(){
    this.size=this.conges.length;
    this.congesApprouves = this.conges.filter(c => c.status === "Approuvé").length;
    this.congesRefuses = this.conges.filter(c => c.status === "Refusé").length;
    this.congesEnAttente = this.conges.filter(c => c.status === "En attente").length;
    this.filteredDemandes = [...this.conges];
    
    console.log('Congés filtrés :',this.conges);
    console.log('la taille des congés:',this.size);
    
  }
  
  filterDemandes() {
    this.filteredDemandes = this.conges.filter(demande => {
      const matchesStatus = this.selectedStatus === 'all' || demande.status === this.selectedStatus;
      return matchesStatus
    });
    this.currentPage = 1;
    console.log('Filtrage:', this.selectedStatus, this.filteredDemandes);
  }
  getStatusText(status: string): string {
  switch(status) {
    case 'pending': return 'En attente';
    case 'approved': return 'Approuvé';
    case 'rejected': return 'Rejeté';
    default: return status;
  }
}
  
get totalPages(): number {
  return Math.ceil(this.filteredDemandes.length / this.itemsPerPage);
}


previousPage(): void {
  if (this.currentPage > 1) {
    this.currentPage--;
  }
}

nextPage(): void {
  if (this.currentPage < this.totalPages) {
    this.currentPage++;
  }
}
  
  
}

