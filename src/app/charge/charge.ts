import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ChargeService } from '../services/charge.service';
import { TypeChargeService } from '../services/typeCharge.service';
import { Charge, TypeCharge } from '../models/charge';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-charge',
  standalone: true,
  imports: [NgxDatatableModule,ReactiveFormsModule,CommonModule],
  templateUrl: './charge.html',
  styleUrls: ['./charge.css']
})
export class ChargeComponent implements OnInit {
  formCharge!: FormGroup;
  charges: Charge[] = [];
  typeCharges: TypeCharge[] = [];
  selectedFile: File | null = null;
  isEdit = false;
  chargeIdToUpdate!: number;

  constructor(
    private fb: FormBuilder,
    private chargeService: ChargeService,
    private typeChargeService: TypeChargeService
  ) {}

  ngOnInit(): void {
    this.formCharge = this.fb.group({
      montant: ['', Validators.required],
      typeChargeId: ['', Validators.required]
    });

    this.loadCharges();
    this.loadTypeCharges();
  }

  loadCharges(): void {
    this.chargeService.getAllCharges().subscribe({
      next: (data) => (this.charges = data),
      error: (err) => console.error('Erreur chargement charges', err)
    });
  }

  loadTypeCharges(): void {
    this.typeChargeService.getAll().subscribe({
      next: (data) => (this.typeCharges = data),
      error: (err) => console.error('Erreur chargement type charges', err)
    });
  }

  onFileSelected(event: any): void {
    const file: File = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  onSubmit(): void {
    const montant = this.formCharge.value.montant;
    const typeChargeId = this.formCharge.value.typeChargeId;

    if (this.isEdit) {
      this.chargeService
        .updateCharge(this.chargeIdToUpdate, this.selectedFile, montant, typeChargeId)
        .subscribe({
          next: () => {
            this.resetForm();
            this.loadCharges();
          },
          error: (err) => console.error('Erreur lors de la mise à jour :', err)
        });
    } else {
      if (!this.selectedFile) {
        alert('Veuillez sélectionner une pièce jointe.');
        return;
      }

      this.chargeService
        .uploadCharge(this.selectedFile, montant, typeChargeId)
        .subscribe({
          next: () => {
            this.resetForm();
            this.loadCharges();
          },
          error: (err) => console.error('Erreur lors de l\'ajout :', err)
        });
    }
    this.loadCharges();
  }

  onEdit(charge: Charge): void {
    this.isEdit = true;
    this.chargeIdToUpdate = charge.id!;
    this.formCharge.patchValue({
      montant: charge.montant,
      typeChargeId: charge.typeCharge.id
    });
    this.selectedFile = null; 
    this.loadCharges();
  }

  onDelete(id: number): void {
    this.chargeService.delete(id).subscribe({
      next: () => this.loadCharges(),
      error: (err) => console.error('Erreur suppression :', err)
    });
    this.loadCharges();
  }

  cancelEdit(): void {
    this.resetForm();
  }

  resetForm(): void {
    this.formCharge.reset();
    this.selectedFile = null;
    this.isEdit = false;
    this.chargeIdToUpdate = 0;
  }
}
