// Angular Core & Common
import { Component } from "@angular/core";
import { CommonModule } from "@angular/common";
import { FormsModule } from "@angular/forms";

// Angular Material Modules
import { MatFormFieldModule, MatLabel } from "@angular/material/form-field";
import { MatDatepickerModule, type MatDatepicker, type MatDatepickerInputEvent } from "@angular/material/datepicker";
import { MatNativeDateModule } from "@angular/material/core";
import { MatIconModule } from "@angular/material/icon";
import { MatInputModule } from "@angular/material/input";
import { MatDialog } from "@angular/material/dialog";

// Custom Components & Services
import { EditDateDialogComponent } from "../edit-date-dialog/edit-date-dialog";
import { DecisionDialogComponent } from "../decision-dialog/decision-dialog";
import { ApiService } from "../services/api";
import { CongeService, Conge } from "../services/conge";

// Interfaces
interface ProcessedDayOff {
  Date: Date;
  Reason: string;
  Duration: number;
  libelle: string;
  dayName: string;
  type?: string;
}

@Component({
  selector: "app-gestion-conge",
  templateUrl: "./gestion-conge.html",
  styleUrls: ["./gestion-conge.css"],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatLabel,
    MatDatepickerModule,
    MatInputModule,
    MatNativeDateModule,
    MatIconModule,
  ],
 

  templateUrl: "./gestion-conge.html",
  styleUrl: "./gestion-conge.css",
})
export class GestionCongeComponent {
  // Variables de base
  minYear = new Date().getFullYear();
  role: string | null = null;
  name: string | null = null;

  // Jours de congé
  daysOff: ProcessedDayOff[] = [];
  selectedYear = "";
  selectedYearDate: Date | null = null;
  loading = false;
  error: string | null = null;
  displayedColumns: string[] = ["Date", "Duration", "Reason", "Actions"];

  // Congés RH
  conges: Conge[] = [];
  filteredDemandes: Conge[] = [];
  selectedStatus = "all";
  searchQuery = "";
  currentPage = 1;
  itemsPerPage = 10;
  name_emp: string | null = null;
  loading_conge = false;
  error_conge: string | null = null;

  // Tab view
  tabValue: "vacances" | "offdays" = "vacances";

  constructor(
    private dialog: MatDialog,
    private apiService: ApiService,
    private congeService: CongeService
  ) {}

  ngOnInit(): void {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    this.role = user.role?.typeRole;
    this.name = user.prénom;

    console.log("Rôle de l’utilisateur:", this.role);

    this.loadConges();
    this.resetFilters();
    this.loadDaysByYear();
  }

  // ---------- Gestion des jours off (vacances) ----------

  filterYears = (date: Date | null): boolean => {
    const year = (date || new Date()).getFullYear();
    return year >= this.minYear;
  };

  loadDaysByYear(year?: number): void {
    this.loading = true;
    this.error = null;

    const fetchYear = year || parseInt(this.selectedYear) || new Date().getFullYear();

    this.apiService.getOffDaysByYear(fetchYear).subscribe({
      next: (apiData) => {
        this.daysOff = apiData.map((item) => {
          const date = new Date(item.date || `${fetchYear}-${item.mois}-${item.jour}`);
          const dayName = date.toLocaleDateString("fr", { weekday: "long" });

          return {
            Date: date,
            Reason: item.libelle,
            Duration: 1,
            libelle: item.libelle,
            dayName: dayName.charAt(0).toUpperCase() + dayName.slice(1),
            type: item.type,
          };
        });

        this.loading = false;
      },
      error: (error) => {
        console.error("Error loading days:", error);
        this.error = "Failed to load data! Please check if the backend is running.";
        this.loading = false;
      },
    });
  }

  SearchByYear(): ProcessedDayOff[] {
    const filterYear = this.selectedYear || new Date().getFullYear().toString();
    return this.daysOff.filter((item) => item.Date.getFullYear().toString() === filterYear);
  }

  chosenYearHandler(normalizedYear: Date, datepicker: MatDatepicker<Date>): void {
    const year = normalizedYear.getFullYear();
    this.selectedYear = year.toString();
    this.selectedYearDate = new Date(year, 0, 1);
    this.loadDaysByYear(year);
    datepicker.close();
  }

  onYearSelected(event: MatDatepickerInputEvent<Date>): void {
    if (event.value) {
      const year = event.value.getFullYear();
      this.selectedYear = year.toString();
      this.selectedYearDate = new Date(year, 0, 1);
      this.loadDaysByYear(year);
    }
  }

  clearYear(): void {
    this.selectedYear = "";
    this.selectedYearDate = null;
    this.loadDaysByYear();
  }

  openEditDialog(item: ProcessedDayOff): void {
    const dialogRef = this.dialog.open(EditDateDialogComponent, {
      width: "300px",
      data: { currentDate: item.Date },
    });

    dialogRef.afterClosed().subscribe((selectedDate: Date) => {
      if (selectedDate) {
        this.loading = true;
        const jour = selectedDate.getDate();
        const mois = selectedDate.getMonth() + 1;

        this.apiService.updateDate(item.libelle, jour, mois).subscribe({
          next: () => this.loadDaysByYear(),
          error: (err) => {
            console.error("Échec de la mise à jour de la date", err);
            this.error = "Échec de la mise à jour de la date";
            this.loading = false;
          },
        });
      }
    });
  }

  selectTab(tab: "vacances" | "offdays"): void {
    this.tabValue = tab;
    this.filterDemandes();
  }

  // ---------- Gestion des congés (RH) ----------

  loadConges(): void {
    this.loading_conge = true;
    this.error_conge = null;

    this.congeService.getAllConges().subscribe({
      next: (data) => {
        this.conges = data;
        this.filteredDemandes = [...data];
        if (data.length > 0) this.name_emp = data[0].user.nom;
        this.loading_conge = false;
      },
      error: (err) => {
        this.error_conge = "Failed to load leave requests";
        this.loading_conge = false;
        console.error("Error loading conges:", err);
      },
    });
  }

  filterDemandes(): void {
    this.filteredDemandes = this.conges.filter((demande) => {
      const matchesStatus = this.selectedStatus === "all" || demande.status === this.selectedStatus;
      const matchesSearch =
        this.searchQuery === "" || demande.user.nom.toLowerCase().includes(this.searchQuery.toLowerCase());

      return matchesStatus && matchesSearch;
    });

    this.currentPage = 1;
  }

  resetFilters(): void {
    this.selectedStatus = "all";
    this.searchQuery = "";
    this.filterDemandes();
  }

  getStatusText(status: string): string {
    switch (status) {
      case "pending":
        return "En attente";
      case "approved":
        return "Approuvé";
      case "rejected":
        return "Rejeté";
      default:
        return status;
    }
  }

  approveDemande(id: number): void {
    this.openDecisionDialog(id, "Approuvé");
  }

  rejectDemande(id: number): void {
    this.openDecisionDialog(id, "Refusé");
  }

  private openDecisionDialog(id: number, defaultStatus: string): void {
    const dialogRef = this.dialog.open(DecisionDialogComponent, {
      width: "545px",
      data: { id, defaultStatus },
    });

    dialogRef.afterClosed().subscribe((updated) => {
      if (updated) this.loadConges();
    });
  }

  // ---------- Pagination ----------

  get totalPages(): number {
    return Math.ceil(this.filteredDemandes.length / this.itemsPerPage);
  }

  previousPage(): void {
    if (this.currentPage > 1) this.currentPage--;
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) this.currentPage++;
  }
}
