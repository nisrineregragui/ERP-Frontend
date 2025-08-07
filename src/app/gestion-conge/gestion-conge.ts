import { Component } from "@angular/core"
import { CommonModule } from "@angular/common"
import { FormsModule } from "@angular/forms"
import { MatFormFieldModule, MatLabel } from "@angular/material/form-field"
import {
  MatCalendar,
  type MatDatepicker,
  type MatDatepickerInputEvent,
  MatDatepickerModule,
} from "@angular/material/datepicker"
import { MatNativeDateModule } from "@angular/material/core"
import { MatIconModule } from "@angular/material/icon"
import { MatInputModule } from "@angular/material/input"
import  { MatDialog } from "@angular/material/dialog"
import { EditDateDialogComponent } from "../edit-date-dialog/edit-date-dialog"
import  { ApiService } from "../services/api"
import { Conge, CongeService } from "../services/conge"
import { DecisionDialogComponent } from "../decision-dialog/decision-dialog"
import { ActivatedRoute } from "@angular/router"
import { NgxDatatableModule } from "@swimlane/ngx-datatable"



interface ProcessedDayOff {
  Date: Date
  Reason: string
  Duration: number
  libelle: string
  dayName: string 
  type?: string
}

@Component({
  selector: "app-gestion-conge",
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatLabel,
    MatDatepickerModule,
    MatInputModule,
    MatNativeDateModule,
    MatIconModule,
    NgxDatatableModule
  ],
  templateUrl: "./gestion-conge.html",
  styleUrl: "./gestion-conge.css",
})
export class GestionCongeComponent {
  minYear = new Date().getFullYear();
  role: string | null = null;
  name: string |null=null;
  
  
  filterYears = (date: Date | null): boolean => {
    const year = (date || new Date()).getFullYear();
    return year >= this.minYear;
  };
  
  
  displayedColumns: string[] = ["Date", "Duration", "Reason", "Actions"]
  
  daysOff: ProcessedDayOff[] = []
  
  
  selectedYear = ""
  selectedYearDate: Date | null = null
  
  loading = false
  error: string | null = null
  
  constructor(
    private dialog: MatDialog,
    private apiService: ApiService,
    private congeService :CongeService,  private route: ActivatedRoute

  ) {}
  
  ngOnInit() {
  if (typeof localStorage !== 'undefined') {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.role = user.role?.typeRole;
    this.name = user.prénom;
    console.log('Rôle de l’utilisateur:', this.role);
  } else {
    this.role = null;
    this.name = 'Utilisateur';
  }
    
    this.route.queryParams.subscribe(params => {
    if (params['status']) {
      this.selectedStatus = params['status'];
      this.tabValue = 'vacances'; 
    }
    this.loadConges();
     this.filterDemandes();
  });
  if (this.role === 'RH') {
    this.tabValue = 'vacances';
  }
    
    
    
    this.loadDaysByYear();
    
    
  }
  loadDaysByYear(year?: number) {
    this.loading = true;
    this.error = null;
    
    const fetchYear = year || parseInt(this.selectedYear) || new Date().getFullYear();
    
    this.apiService.getOffDaysByYear(fetchYear).subscribe({
      next: (apiData) => {
        console.log("API Response:", apiData);
        
        
        this.daysOff = apiData.map((item) => {
          const date = new Date(item.date || `${fetchYear}-${item.mois}-${item.jour}`);
          const dayName = date.toLocaleDateString('fr', { weekday: 'long' });
          console.log("type du JourOff",item.type);
          
          return {
            Date: date,
            Reason: item.libelle,
            Duration: 1,
            libelle: item.libelle,
            dayName: dayName.charAt(0).toUpperCase() + dayName.slice(1),
            type: item.type
          };
        });
        
        this.loading = false;
      },
      error: (error) => {
        console.error("Error loading days:", error);
        this.error = "Failed to load data! Please check if the backend is running.";
        this.loading = false;
      }
    });
  }
  SearchByYear(): ProcessedDayOff[] {
    
    const filterYear = this.selectedYear || new Date().getFullYear().toString();
    
    return this.daysOff.filter((item) => {
      const itemYear = item.Date.getFullYear().toString();
      return itemYear === filterYear;
    });
  }
  /* Fontend logic  */
  tabValue: "vacances" | "offdays" = "offdays";


  
  selectTab(tab: "vacances" | "offdays") {
    this.tabValue = tab;
    this.filterDemandes();
  }
  chosenYearHandler(normalizedYear: Date, datepicker: MatDatepicker<Date>) {
    const year = normalizedYear.getFullYear();
    this.selectedYear = year.toString();
    this.selectedYearDate = new Date(year, 0, 1);
    this.loadDaysByYear(year); 
    datepicker.close();
  }
  
  onYearSelected(event: MatDatepickerInputEvent<Date>) {
    if (event.value) {
      const year = event.value.getFullYear();
      this.selectedYear = year.toString();
      this.selectedYearDate = new Date(year, 0, 1);
      this.loadDaysByYear(year);  
    }
  }
  
  clearYear() {
    this.selectedYear = "";
    this.selectedYearDate = null;
    this.loadDaysByYear();  
  }
  openEditDialog(item: ProcessedDayOff): void {
    const dialogRef = this.dialog.open(EditDateDialogComponent, {
      width: '300px',
      data: { currentDate: item.Date }
    });
    
    dialogRef.afterClosed().subscribe((selectedDate: Date) => {
      if (selectedDate) {
        this.loading = true;
        const jour = selectedDate.getDate();
        const mois = selectedDate.getMonth() + 1;
        
        this.apiService.updateDate(item.libelle, jour, mois).subscribe({
          next: () => {
            this.loadDaysByYear();
          },
          error: (err) => {
            console.error('Échec de la mise à jour de la date', err);
            this.error = 'Échec de la mise à jour de la date';
            this.loading = false;
          }
        });
      }
    });
  }
 

  /* ***************************CONGEEEEEEEEE LOGIQUE POUR RH********************************* */


loadingVacances = false;
errorVacances = '';
demandes = []
  
filteredDemandes: any[] = [];
selectedStatus = 'all';
searchQuery = '';
currentPage = 1;
itemsPerPage = 10;
conges: Conge[] = [];
  loading_conge = false;
  error_conge: string | null = null;
  name_emp:string  |null=null;

  loadConges(): void {
    this.loading_conge = true;
    this.error_conge = null;
    
    this.congeService.getAllConges().subscribe({
      next: (data) => {
         console.log("nisrne",data);
        this.conges = data;
        this.filteredDemandes = [...this.conges];
        this.filterDemandes();
        if (data.length > 0) {
        this.name_emp = data[0].user.nom;
      }
        
        this.loading_conge = false;
      },
      error: (err) => {
        this.error_conge = 'Failed to load leave requests';
        this.loading_conge = false;
        console.error('Error loading conges:', err);
      }
    });
  }

filterDemandes() {
  this.filteredDemandes = this.conges.filter(demande => {
    const matchesStatus = this.selectedStatus === 'all' || demande.status === this.selectedStatus;
    const matchesSearch = this.searchQuery === '' || 
      demande.user.nom.toLowerCase().includes(this.searchQuery.toLowerCase());
    return matchesStatus && matchesSearch;
  });
  this.currentPage = 1;
}

resetFilters() {
  this.selectedStatus = 'all';
  this.searchQuery = '';
  this.filterDemandes();
}

getStatusText(status: string): string {
  switch(status) {
    case 'pending': return 'En attente';
    case 'approved': return 'Approuvé';
    case 'rejected': return 'Rejeté';
    default: return status;
  }
}

approveDemande(id: number): void {
  this.openDecisionDialog(id, 'Approuvé');
  
}

rejectDemande(id: number): void {
  this.openDecisionDialog(id, 'Refusé');

}

private openDecisionDialog(id: number, defaultStatus: string): void {
  const dialogRef = this.dialog.open(DecisionDialogComponent, {
    width: '545px',
    data: { 
      id: id,
      defaultStatus: defaultStatus 
    }
  });

  dialogRef.afterClosed().subscribe(updated => {
    if (updated) {
      this.loadConges();
    }
  });
}

// Calculate total pages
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
onPage(event: any): void {
  this.currentPage = event.offset + 1;
}

columns = [
  { name: 'Employé', prop: 'user.nom' },
  { name: 'Date début' },
  { name: 'Date fin' },
  { name: 'Commentaire', prop: 'raisonE' },
  { name: 'Justification RH', prop: 'raisonRH' },
  { name: 'Statut' }
];

}

 


  
  
