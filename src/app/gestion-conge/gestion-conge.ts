import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-gestion-conge',
  imports: [CommonModule,FormsModule], 
  templateUrl: './gestion-conge.html',
  styleUrl: './gestion-conge.css'
})
export class GestionCongeComponent {
  displayedColumns: string[] = ['Date', 'Duration', 'Reason', 'Actions'];

        MockData = [
          { id : 1, Date: '2023-01-01', Duration: 2 , Reason: 'Ashoura' },
          { id : 2, Date: '2024-01-02', Duration: 1 , Reason: 'Eid' },
          { id : 3, Date: '2025-01-03', Duration: 3 , Reason: 'xxx' },
          ]


        selectedYear: string = '';

         SearchByYear() {
             if (!this.selectedYear) 
                 return this.MockData;
            return this.MockData.filter(item => {
              const year = new Date(item.Date).getFullYear().toString();
                 return year === this.selectedYear; });
                       }

          tabValue: 'vacances' | 'offdays' = 'offdays';

           selectTab(tab: 'vacances' | 'offdays') {
              this.tabValue = tab;
               }

  
            onYearChange(event: Event) {
               this.selectedYear = (event.target as HTMLSelectElement).value;
                 }
}

