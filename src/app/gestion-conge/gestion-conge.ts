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

interface ProcessedDayOff {
  Date: Date
  Reason: string
  Duration: number
  libelle: string
  dayName: string 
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
    MatCalendar,
  ],
  templateUrl: "./gestion-conge.html",
  styleUrl: "./gestion-conge.css",
})
export class GestionCongeComponent {
  minYear = new Date().getFullYear()-1;
  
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
  ) {}
  
  ngOnInit() {
    
    this.selectedYear = new Date().getFullYear().toString();
    this.selectedYearDate = new Date(this.selectedYear);
    this.loadAllDays();
  }
  loadAllDays() {
    this.loading = true
    this.error = null
    
    this.apiService.getOffDays().subscribe({
      next: (apiData) => {
        console.log("API Response:", apiData)
        
          this.daysOff = apiData.map((item) => {
          const year = this.selectedYear ? Number.parseInt(this.selectedYear) : new Date().getFullYear()
          const date = new Date(year, (item.mois || 1) - 1, item.jour || 1)
          
          
          const dayName = date.toLocaleDateString('Fr', { weekday: 'long' });
          
          return {
            Date: date,
            Reason: item.libelle,
            Duration: 1,
            libelle: item.libelle,
            dayName: dayName.charAt(0).toUpperCase() + dayName.slice(1).toLowerCase() // Add day name
          }
        })
        
        console.log("Processed Data:", this.daysOff)
        this.loading = false
      },
      error: (error) => {
        console.error("Error loading days:", error)
        this.error = "Failed to load data !!'check if the backend is running'"
        this.loading = false
      },
    })
  }
  SearchByYear(): ProcessedDayOff[] {
    
    const filterYear = this.selectedYear || new Date().getFullYear().toString();
    
    return this.daysOff.filter((item) => {
      const itemYear = item.Date.getFullYear().toString();
      return itemYear === filterYear;
    });
  }
  /* Fontend logic  */
  tabValue: "vacances" | "offdays" = "offdays"
  
  selectTab(tab: "vacances" | "offdays") {
    this.tabValue = tab
  }
  
  chosenYearHandler(normalizedYear: Date, datepicker: MatDatepicker<Date>) {
    const year = normalizedYear.getFullYear()
    this.selectedYear = year.toString()
    this.selectedYearDate = new Date(year, 0, 1)
    
    // TO reload data with NEWYEAR
    this.loadAllDays()
    
    datepicker.close()
  }
  
  onYearSelected(event: MatDatepickerInputEvent<Date>) {
    if (event.value) {
      const year = event.value.getFullYear()
      this.selectedYear = year.toString()
      this.selectedYearDate = new Date(year, 0, 1)
      
      // TO reload data with NEWYEAR
      this.loadAllDays()
    }
  }
  
  clearYear() {
    this.selectedYear = ""
    this.selectedYearDate = null
    
    //Reload data
    this.loadAllDays()
  }
  
  openEditDialog(item: ProcessedDayOff): void {
    const dialogRef = this.dialog.open(EditDateDialogComponent, {
      width: '300px',
      data: { currentDate: item.Date }
    });
    
    dialogRef.afterClosed().subscribe((selectedDate: Date) => {
      if (selectedDate) {
        this.loading = true;
        
        this.apiService.updateDay(item.libelle, selectedDate).subscribe({
          next: () => {
            this.loadAllDays(); 
            
          },
          error: (err) => {
            console.error('Failed to update date:', err);
            this.error = 'Échec de la mise à jour de la date';
            this.loading = false;
          }
        });
      }
    });
  }}
  