import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ChargeService } from '../services/charge.service';
import { TypeChargeService } from '../services/typeCharge.service';
import { Charge, TypeCharge } from '../models/charge';
import { ReactiveFormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

@Component({
  selector: 'app-charge',
  standalone: true,
  imports: [ReactiveFormsModule, NgxDatatableModule],
  templateUrl: './charge.html',
  styleUrl: './charge.css'
})
export class ChargeComponent implements OnInit {
  charges: Charge[] = [];
  typeCharges: TypeCharge[] = [];

  formCharge!: FormGroup;
  isEdit = false;
  editId: number | null = null;
  selectedFile: File | null = null;

  constructor(
    private chargeService: ChargeService,
    private typeChargeService: TypeChargeService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.loadCharges();
    this.loadTypeCharges();
  }

  initForm(): void {
    this.formCharge = this.fb.group({
      montant: [null, Validators.required],
      typeCharge: [null, Validators.required]
    });
  }

  onFileChange(event: any): void {
    if (event.target.files && event.target.files.length > 0) {
      this.selectedFile = event.target.files[0];
    }
  }

  loadCharges(): void {
    this.chargeService.getAllCharges().subscribe({
      next: data => this.charges = data,
      error: err => console.error(err)
    });
  }

  loadTypeCharges(): void {
    this.typeChargeService.getAll().subscribe({
      next: data => this.typeCharges = data,
      error: err => console.error(err)
    });
  }

  onSubmit(): void {
    if (!this.formCharge.valid) return;
  
    const formData = new FormData();
    formData.append('montant', this.formCharge.get('montant')?.value);
    formData.append('typeCharge', this.formCharge.get('typeCharge')?.value);
    if (this.selectedFile) {
      formData.append('piecesJointe', this.selectedFile);
    }
  
    if (this.isEdit && this.editId != null) {
      this.chargeService.update(this.editId, formData).subscribe(() => {
        this.loadCharges();
        this.cancelEdit();
      });
    } else {
      this.chargeService.create(formData).subscribe(() => {
        this.loadCharges();
        this.formCharge.reset();
        this.selectedFile = null;
      });
    }
  }
  

  onEdit(charge: Charge): void {
    this.isEdit = true;
    this.editId = charge.id!;
    this.formCharge.patchValue({
      montant: charge.montant,
      typeCharge: charge.typeCharge.id
    });
    this.selectedFile = null;
  }

  cancelEdit(): void {
    this.isEdit = false;
    this.editId = null;
    this.formCharge.reset();
    this.selectedFile = null;
  }

  onDelete(id: number): void {
    if (confirm('Confirmer la suppression ?')) {
      this.chargeService.delete(id).subscribe(() => {
        this.loadCharges();
      });
    }
  }
}
