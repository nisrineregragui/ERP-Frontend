import { Component, OnInit } from '@angular/core';
import { Produit } from '../models/produit';
import { ProduitService } from '../services/produit';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
@Component({
  selector: 'app-produit',
  imports: [ReactiveFormsModule, CommonModule, NgxDatatableModule],
  templateUrl: './produit.html',
  styleUrl: './produit.css'
})
export class ProduitComponant {
  produits: Produit[] = [];
  produitForm: FormGroup;
  isEditing: boolean = false;
  currentId: number | null = null;

  constructor(private produitService: ProduitService, private fb: FormBuilder) {
    this.produitForm = this.fb.group({
      titre: [''],
      description: [''],
      prix: [''],
      date_ajout: [''],
      dated: [''],
      datef: [''],
      statut: [''],
      titule: ['']
    });
  }

  ngOnInit(): void {
    this.loadProduits();
  }

  loadProduits(): void {
    this.produitService.getAllProduits().subscribe(data => {
      this.produits = data;
    });
  }

  onSubmit(): void {
    const produit = this.produitForm.value;

    if (this.isEditing && this.currentId != null) {
      this.produitService.updateProduit(this.currentId, produit).subscribe(() => {
        this.resetForm();
        this.loadProduits();
      });
    } else {
      this.produitService.createProduit(produit).subscribe(() => {
        this.resetForm();
        this.loadProduits();
      });
    }
  }

  editProduit(produit: Produit): void {
    this.produitForm.patchValue(produit);
    this.currentId = produit.id || null;
    this.isEditing = true;
  }

  deleteProduit(id: number): void {
    this.produitService.deleteProduit(id).subscribe(() => {
      this.loadProduits();
    });
    this.loadProduits();
  }

  resetForm(): void {
    this.produitForm.reset();
    this.isEditing = false;
    this.currentId = null;
  }
}


