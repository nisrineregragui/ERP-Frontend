import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ChargeService } from '../services/charge.service';
import { TypeChargeService } from '../services/typeCharge.service';
import { Charge, TypeCharge } from '../models/charge';
import { ReactiveFormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';



@Component({
  selector: 'app-charge',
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
      piecesJointe: ['', Validators.required],
      typeCharge: [null, Validators.required]
    });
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

    const payload: Charge = {
      ...this.formCharge.value,
      typeCharge: this.typeCharges.find(t => t.id === +this.formCharge.value.typeCharge)!
    };

    if (this.isEdit && this.editId != null) {
      this.chargeService.update(this.editId, payload).subscribe(() => {
        this.loadCharges();
        this.cancelEdit();
      });
    } else {
      this.chargeService.create(payload).subscribe(() => {
        this.loadCharges();
        this.formCharge.reset();
      });
    }
  }

  onEdit(charge: Charge): void {
    this.isEdit = true;
    this.editId = charge.id!;
    this.formCharge.patchValue({
      montant: charge.montant,
      piecesJointe: charge.piecesJointe,
      typeCharge: charge.typeCharge.id
    });
  }

  cancelEdit(): void {
    this.isEdit = false;
    this.editId = null;
    this.formCharge.reset();
  }

  onDelete(id: number): void {
    if (confirm('Confirmer la suppression ?')) {
      this.chargeService.delete(id).subscribe(() => {
        this.loadCharges();
      });
    }
  }
}
