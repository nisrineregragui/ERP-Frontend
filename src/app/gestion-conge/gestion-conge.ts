import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormField, MatFormFieldModule, MatLabel } from '@angular/material/form-field';
import { MatCalendar, MatDatepicker, MatDatepickerInputEvent, MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatDialog } from '@angular/material/dialog';
import { EditDateDialogComponent } from '../edit-date-dialog/edit-date-dialog';


@Component({
  selector: 'app-gestion-conge',
  imports: [CommonModule,FormsModule,MatFormFieldModule,MatLabel,MatDatepickerModule,MatInputModule,MatNativeDateModule, MatIconModule,MatCalendar], 
  templateUrl: './gestion-conge.html',
  styleUrl: './gestion-conge.css'
})

export class GestionCongeComponent {
  displayedColumns: string[] = ['Date', 'Duration', 'Reason', 'Actions'];
  
  MockData = [
    { id: 1, Date: '2023-01-01', Duration: 2, Reason: 'Ashoura' },
    { id: 2, Date: '2024-01-02', Duration: 1, Reason: 'Eid' },
    { id: 3, Date: '2025-01-03', Duration: 3, Reason: 'xxx' },
    { id: 4, Date: '2025-03-03', Duration: 3, Reason: 'xxx' },
    { id: 5, Date: '2025-04-03', Duration: 3, Reason: 'xxx' },
    { id: 5, Date: '2025-05-03', Duration: 3, Reason: 'xxx' },
    
  ];
  
  selectedYear: string = '';
  selectedYearDate: Date | null = null;
  


  SearchByYear() {
  const currentYear = new Date().getFullYear().toString();

  const yearToFilter = this.selectedYear || currentYear;

  return this.MockData.filter(item => {
    const year = new Date(item.Date).getFullYear().toString();
    return year === yearToFilter;
  });
}

  
  tabValue: 'vacances' | 'offdays' = 'offdays';
  
  selectTab(tab: 'vacances' | 'offdays') {
    this.tabValue = tab;
  }
  
  
  chosenYearHandler(normalizedYear: Date, datepicker: MatDatepicker<Date>) {
    const year = normalizedYear.getFullYear();
    this.selectedYear = year.toString();
    this.selectedYearDate = new Date(year, 0, 1);
    
    
    
    datepicker.close();
  }
  
  
  onYearSelected(event: MatDatepickerInputEvent<Date>) {
    if (event.value) {
      const year = event.value.getFullYear();
      this.selectedYear = year.toString();
      this.selectedYearDate = new Date(year, 0, 1);
    }
  }
  
  
  clearYear() {
    this.selectedYear = '';
    this.selectedYearDate = null;
  }
  
  
  constructor(private dialog: MatDialog) {}
  
  openEditDialog(item: any): void {
    const dialogRef = this.dialog.open(EditDateDialogComponent, {
      width: '300px',
      data: { date: item.Date }
    });
    
    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        item.Date = result;
        //save to bcknd
      }
    });
  }
}