import { Component, OnInit } from '@angular/core';
import { ProjetService } from '../services/ProjectService';
import { Projet } from '../models/projet';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
@Component({
  selector: 'app-projet-rh',
  imports: [CommonModule, ReactiveFormsModule,NgxDatatableModule],
  templateUrl: './projet-rh.html',
  styleUrl: './projet-rh.css'
})


export class ProjetRH implements OnInit {
  projets: Projet[] = [];
  projetForm!: FormGroup;
  editMode = false;
  projetEnCoursId: number | null = null;
  message: string = '';

  constructor(private projetService: ProjetService, private fb: FormBuilder) {}

  ngOnInit(): void {
    this.initForm();
    this.chargerProjets();
  }

  initForm(): void {
    this.projetForm = this.fb.group({
      titule: ['', Validators.required],
      dateD: ['', Validators.required],
      dateF: ['', Validators.required],
      statut: ['', Validators.required]
    });
  }

  chargerProjets(): void {
    this.projetService.getProjets().subscribe({
      next: (data) => {
        this.projets = data.sort((a, b) => new Date(b.dateD).getTime() - new Date(a.dateD).getTime());
      },
      error: () => {
        this.message = "Erreur lors du chargement des projets.";
      }
    });
  }

  soumettre(): void {
    if (this.projetForm.invalid) {
      this.message = "Veuillez remplir tous les champs correctement.";
      return;
    }

    const { titule, dateD, dateF,statut } = this.projetForm.value;

    if (new Date(dateF) < new Date(dateD)) {
      this.message = "La date de fin doit être supérieure ou égale à la date de début.";
      return;
    }

    const projet: Projet = { titule, dateD, dateF,statut };

    if (this.editMode && this.projetEnCoursId) {
      this.projetService.updateProjet(this.projetEnCoursId, projet).subscribe({
        next: () => {
          this.message = "Projet modifié avec succès.";
          this.resetForm();
          this.chargerProjets();
        },
        error: () => this.message = "Erreur lors de la modification."
      });
    } else {
      this.projetService.addProjet(projet).subscribe({
        next: () => {
          this.message = "Projet ajouté avec succès.";
          this.resetForm();
          this.chargerProjets();
        },
        error: () => this.message = "Erreur lors de l'ajout."
      });
    }
  }

  modifier(projet: Projet): void {
    this.editMode = true;
    this.projetEnCoursId = projet.id!;
    this.projetForm.patchValue(projet);
  }

  supprimer(id: number): void {
    this.projetService.deleteProjet(id).subscribe({
      next: () => {
        this.message = "Projet supprimé.";
        this.chargerProjets();
      },
      error: () => this.message = "Erreur lors de la suppression."
    });
  }

  resetForm(): void {
    this.projetForm.reset();
    this.editMode = false;
    this.projetEnCoursId = null;
  }
}
