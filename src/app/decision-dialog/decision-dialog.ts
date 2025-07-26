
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
  
  statut_app_ref : string='';

  onSubmit(): void {
    this.statut_app_ref=this.data.defaultStatus;
    if (!this.comment && this.statut_app_ref==='Refusé' ) {
      this.error = 'Nous vous prions de préciser le motif de votre refus';
      return;
    }

    this.isSubmitting = true;
    this.error = '';

    this.congeService.updateCongeStatus(
      this.data.id, 
      this.data.defaultStatus, 
      this.comment,
    ).subscribe({
      next: () => {
        this.isSubmitting = false;
        this.dialogRef.close(true);
      },
      error: (err) => {
        this.isSubmitting = false;
        this.error = err.message || 'Erreur lors de la mise à jour du statut';
      }
    });
  }

  onCancel(): void {
    this.dialogRef.close(false);
  }
}




