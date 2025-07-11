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
    this.loadAllDays()
  }
  
  loadAllDays() {
    this.loading = true
    this.error = null
    
    this.apiService.getOffDays().subscribe({
      next: (apiData) => {
        console.log("API Response:", apiData) //to debugg
        
        this.daysOff = apiData.map((item) => {
          // get Selected Date or Current Date otherwise
          const year = this.selectedYear ? Number.parseInt(this.selectedYear) : new Date().getFullYear()
          
          //date year/1 default/1 default
          const date = new Date(year, (item.mois || 1) - 1, item.jour || 1)
          
          return {
            Date: date,
            Reason: item.libelle,
            Duration: 1, // to make it dynamic later
            libelle: item.libelle, 
          }
        })
        
        console.log("Processed Data:", this.daysOff) // to debugg
        this.loading = false
      },
      error: (error) => {
        console.error("Error liasing days:", error)
        this.error = "Failed to load data !!'check if the backend is running'"
        this.loading = false
      },
    })
  }
  
  SearchByYear(): ProcessedDayOff[] {
    if (!this.selectedYear) {
      return this.daysOff
    }
    
    return this.daysOff.filter((item) => {
      const itemYear = item.Date.getFullYear().toString()
      return itemYear === this.selectedYear
    })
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
      width: "300px",
      data: { date: item.Date },
    })
    
    dialogRef.afterClosed().subscribe((result) => {
      if (result) {
        // Send update to API
        this.apiService.updateDay(item.libelle, result.dayNumber).subscribe({
          next: () => {
            this.loadAllDays() // refresh daaata
          },
          error: (error) => {
            console.error("Error updating day:", error)
            this.error = "Failed to update day"
          },
        })
      }
    })
  }
}
