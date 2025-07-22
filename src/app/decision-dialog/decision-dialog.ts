
import { Component, Inject } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CongeService } from '../services/conge';

@Component({
  selector: 'app-decision-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './decision-dialog.html',
  styleUrls: ['./decision-dialog.css']
})
export class DecisionDialogComponent {
  comment = '';
  error = '';
  isSubmitting = false;

  constructor(
    public dialogRef: MatDialogRef<DecisionDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: { id: number, defaultStatus: string },
    private congeService: CongeService
  ) {}

  onSubmit(): void {
    if (!this.comment) {
      this.error = 'Please enter a comment';
      return;
    }

    this.isSubmitting = true;
    this.error = '';

    this.congeService.updateCongeStatus(
      this.data.id, 
      this.data.defaultStatus, 
      this.comment
    ).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.error = err.message || 'Failed to update status';
      }
    });
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}




