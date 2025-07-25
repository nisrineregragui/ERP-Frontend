import {AfterViewInit, Component, ViewChild,OnInit, ChangeDetectorRef} from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';
import { ProjetsByUserIDService, UserProjet } from '../services/projets-by-user-id';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-projet',
  imports: [MatTableModule,MatPaginatorModule,CommonModule,FormsModule],
  templateUrl: './projet.html',
  styleUrl: './projet.css'
})
export class ProjetComponent implements OnInit{
  constructor(private cdr: ChangeDetectorRef, private projetsByUserIDService:ProjetsByUserIDService) {}
  name:string | null=null;
  id:  number | null = null;
  
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  
  ngOnInit(): void {
  const storedUser = localStorage.getItem('user');
  if (storedUser) {
    const user = JSON.parse(storedUser);
    this.name = user.prénom;
    this.id = user.id ?? null;
    
    if (this.id !== null) {
      this.projetsByUserIDService.getProjetsByUserId(this.id).subscribe({
        next: (data) => {
          this.projetsByUserID=data;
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

  }

  /* tableau ses projets*/
  filteredDemandes: any[] = [];
  selectedStatus = 'all';
  currentPage = 1;
  itemsPerPage = 10;
  searchQuery='';
  projetsByUserID: UserProjet[] = [];

   loadProjetsData() {
    this.filteredDemandes = this.projetsByUserID
  }

  filterDemandes() {
    this.filteredDemandes = this.projetsByUserID.filter(demande => {
      const matchesStatus = this.selectedStatus === 'all' || demande.projet.statut=== this.selectedStatus;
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



 
 





