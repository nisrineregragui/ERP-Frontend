import {AfterViewInit, Component, ViewChild,OnInit, ChangeDetectorRef} from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { ProjetsByUserIDService, UserProjet } from '../services/projets-by-user-id';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Inject, PLATFORM_ID } from '@angular/core';

@Component({
  selector: 'app-projet',
  imports: [MatTableModule,MatPaginatorModule,CommonModule,FormsModule],
  templateUrl: './projet.html',
  styleUrl: './projet.css'
})
export class ProjetComponent implements OnInit{
  constructor(
    private cdr: ChangeDetectorRef,
    private projetsByUserIDService: ProjetsByUserIDService,
    @Inject(PLATFORM_ID) private platformId: Object  
  ) {}
  name:string | null=null;
  id:  number | null = null;
  
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  
  ngOnInit(): void {
    
    if (isPlatformBrowser(this.platformId)) {
      const storedUser = localStorage.getItem('user');
      
      if (storedUser) {
        const user = JSON.parse(storedUser);
        this.name = user.prénom;
        this.id = user.id ?? null;
        
        if (this.id !== null) {
          this.projetsByUserIDService.getProjetsByUserId(this.id).subscribe({
            next: (data) => {
              this.projetsByUserID = data;
              console.log('Debugg', this.projetsByUserID);
              this.loadProjetsData();
              this.sortByDateAffectation();
            },
            error: (err) => {
              console.error('Failed to fetch projects:', err);
            }
          });
        }
      }
    } else {
      this.name = 'Utilisateur';
      this.id = null;
      this.projetsByUserID = [];
    }
  }
  
  /* tableau ses projets*/
  filteredDemandes: UserProjet[] = [];
  selectedStatus = 'all';
  currentPage = 1;
  itemsPerPage = 10;
  searchQuery='';
  projetsByUserID: UserProjet[] = [];
  
  loadProjetsData() {
    this.filteredDemandes = this.projetsByUserID ?? [];
  }
  
  filterDemandes() {
    if (!this.projetsByUserID || !Array.isArray(this.projetsByUserID)) {
      this.filteredDemandes = [];
      this.currentPage = 1;
      return;
    }
    
    this.filteredDemandes = this.projetsByUserID.filter(demande => {
      const matchesStatus = this.selectedStatus === 'all' || demande.projet.statut === this.selectedStatus;
      const matchesSearch = this.searchQuery === '' || (demande.projet.titule ?? '').toLowerCase().includes(this.searchQuery.toLowerCase());
      return matchesStatus && matchesSearch;
    });
    
    this.currentPage = 1;
  }
  
  
  
  
  getStatusText(status: string): string {
    switch(status) {
      case 'pending': return 'En cours';
      case 'approved': return 'prévu';
      case 'rejected': return 'Terminé';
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
  
  sortByDateAffectation(): void {
    if (!this.filteredDemandes || !Array.isArray(this.filteredDemandes)) return;
    this.filteredDemandes.sort((a, b) => {
      const dateA = new Date(a.dateAffectation ?? '').getTime();
      const dateB = new Date(b.dateAffectation ?? '').getTime();
      return dateB - dateA;
    });
    
    
    
  }
  
  
  
  resetFilters() {
    this.selectedStatus = 'all';
    this.searchQuery = '';
    this.filterDemandes();
  }
}










