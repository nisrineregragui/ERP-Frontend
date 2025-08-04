import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-demande-support-dialog-component',
  imports: [FormsModule],
  templateUrl: './demande-support-dialog-component.html',
  styleUrl: './demande-support-dialog-component.css'
})
export class DemandeSupportDialogComponent {

  demande = {
    description: ''
  };

  constructor(public dialogRef: MatDialogRef<DemandeSupportDialogComponent>) {}
  error_message :string |null=null;

  submit(): void {
    if(!this.demande.description){
      this.error_message='Veuillez Entrer une description de votre demande de support !';
    }
  
    if (this.demande.description.trim()) {
      this.dialogRef.close(this.demande);
    }
  }

  cancel(): void {
    this.dialogRef.close();
  }
}

