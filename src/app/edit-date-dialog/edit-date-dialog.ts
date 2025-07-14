import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatButtonModule } from '@angular/material/button';
import { MatDialogModule } from '@angular/material/dialog';

@Component({
  selector: 'app-edit-date-dialog',
  standalone: true,
  imports: [
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatDialogModule
  ],
  templateUrl: './edit-date-dialog.html',
  styleUrl: './edit-date-dialog.css'
})
export class EditDateDialogComponent {
  selectedDate: Date;
  today = new Date();

  constructor(
    public dialogRef: MatDialogRef<EditDateDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { currentDate: Date }
  ) {
    this.selectedDate = new Date(data.currentDate);
  }

  // Only allow future dates
  filterDates = (date: Date | null): boolean => {
    if (!date) return false;
    return date >= this.getStartOfDay(this.today);
  };

  private getStartOfDay(date: Date): Date {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate());
  }

  save(): void {
    this.dialogRef.close(this.selectedDate);
  }

  cancel(): void {
    this.dialogRef.close();
  }
}