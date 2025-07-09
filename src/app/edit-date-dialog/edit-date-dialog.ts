import { CommonModule } from '@angular/common';
import { Component, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatNativeDateModule } from '@angular/material/core';
import { MatCalendar, MatDatepickerModule } from '@angular/material/datepicker';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';

@Component({
  selector: 'app-edit-date-dialog',
 imports: [
    CommonModule,
    FormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatDatepickerModule,
    MatNativeDateModule,
    MatButtonModule,
    MatIconModule,
    MatCalendar
  ],
  templateUrl: './edit-date-dialog.html',
  styleUrl: './edit-date-dialog.css'
})
export class EditDateDialogComponent {
  selectedDate: Date;

  constructor(
    public dialogRef: MatDialogRef<EditDateDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) {
    this.selectedDate = new Date(data.date);
  }

  save(): void {
    this.dialogRef.close(this.selectedDate);
  }

  cancel(): void {
    this.dialogRef.close();
  }

  today = new Date();

filterDates = (date: Date | null): boolean => {
  if (!date) return false;
  
  return date >= this.getStartOfDay(this.today);
};

getStartOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

}
