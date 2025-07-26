import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ChargeService } from '../services/charge.service';
import { Charge, TypeCharge } from '../models/charge';
import { ReactiveFormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CommonModule } from '@angular/common';
import { TypeChargeService } from '../services/typeCharge.service';



@Component({
  selector: 'app-charge',
  standalone: true,
  imports: [NgxDatatableModule, CommonModule, ReactiveFormsModule],
  templateUrl: './charge.html',
  styleUrl: './charge.css'
})
export class ChargeComponent implements OnInit {
   formCharge!: FormGroup;
  charges: Charge[] = [];
  typeCharges: TypeCharge[] = [];
  selectedFile: File | null = null;
  isEdit = false;
  chargeId!: number;

  constructor(
    private fb: FormBuilder,
    private chargeService: ChargeService,
    private typeChargeService: TypeChargeService
  ) {}

  ngOnInit(): void {
    this.formCharge = this.fb.group({
      montant: ['', Validators.required],
      typeCharge: ['', Validators.required]
    });

    this.loadCharges();
    this.loadTypeCharges();
  }

 
  loadCharges(): void {
    this.chargeService.getAllCharges().subscribe({
      next: (data) => this.charges = data,
      error: (err) => console.error('Erreur chargement charges', err)
    });
  }

  loadTypeCharges(): void {
    this.typeChargeService.getAll().subscribe({
      next: (data: TypeCharge[]) => this.typeCharges = data,
      error: (err: any) => console.error('Erreur chargement typeCharges', err)
    });
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    }
  }


  onSubmit(): void {
    const formData = new FormData();
    formData.append('montant', this.formCharge.value.montant);
    formData.append('typeCharge', this.formCharge.value.typeCharge);
    if (this.selectedFile) {
      formData.append('file', this.selectedFile);
    }

    if (this.isEdit) {
      this.chargeService.update(this.chargeId, formData).subscribe({
        next: () => {
          this.loadCharges();
          this.formCharge.reset();
          this.isEdit = false;
          this.selectedFile = null;
        }
      });
    } else {
      this.chargeService.create(formData).subscribe({
        next: () => {
          this.loadCharges();
          this.formCharge.reset();
          this.selectedFile = null;
        }
      });
    }
  }

  onEdit(charge: Charge): void {
    this.isEdit = true;
    this.chargeId = charge.id!;
    this.formCharge.patchValue({
      montant: charge.montant,
      typeCharge: charge.typeCharge.id
    });
  }

  onDelete(id: number): void {
    this.chargeService.delete(id).subscribe({
      next: () => this.loadCharges()
    });
  }

  cancelEdit(): void {
    this.isEdit = false;
    this.formCharge.reset();
    this.selectedFile = null;
  }
}