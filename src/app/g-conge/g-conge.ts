import { Component, OnInit } from '@angular/core';
import { Conge } from '../models/conge';
import { ActivatedRoute } from '@angular/router';
import { CongeService } from '../services/conge.service';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-g-conge',
  standalone: true,
  imports: [NgxDatatableModule, CommonModule, ReactiveFormsModule,FormsModule],
  templateUrl: './g-conge.html',
  styleUrls: ['./g-conge.css']
})
export class GConge implements OnInit {
  conges: Conge[] = [];
  role: string = '';
  name: string = '';
  formConge!: FormGroup;
  searchTerm: string = ''; 
  filteredConge: Conge[] = [];

  columns = [
    { name: 'ID', prop: 'id' },
    { name: 'Date Début', prop: 'dateD' },
    { name: 'Date Fin', prop: 'dateF' },
    { name: 'Raison Employé', prop: 'raisonE' },
    { name: 'Raison RH', prop: 'raisonRH' },
    { name: 'Statut', prop: 'status' },
    { name: 'Durée Totale', prop: 'dureeT' },
    { name: 'Durée Consommée', prop: 'dureeConsome' },
    { name: 'Nom Utilisateur', prop: 'nomUtilisateur' }
  ];

  constructor(
    private route: ActivatedRoute,
    private congeService: CongeService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.role = user.role?.typeRole || '';
    this.name = user.prénom || '';

    this.formConge = this.fb.group({
      dateD: ['', [Validators.required, this.futureDateValidator()]],
      dateF: ['', [Validators.required, this.futureDateValidator()]],
      raisonE: ['', [Validators.required]]
}, { validator: this.dateRangeValidator });  

    if (user.id) {
      this.loadCongesByUserId(user.id);
    }
  }

  loadCongesByUserId(id: number): void {
    this.congeService.getCongeById(id).subscribe({
      next: (data) => {
        this.conges = (data as Conge[]).map((conge: any) => ({
          ...conge,
          nomUtilisateur: `${conge.user?.nom || ''} ${conge.user?.prénom || ''}`
        }));
        this.filteredConge = this.conges;
        console.log('✅ Données récupérées :', this.conges);
      },
      error: (err) => {
        console.error('❌ Erreur lors du chargement des congés :', err);
      }
    });
  }

  ajouterConge(): void {
    this.formConge.markAllAsTouched();
    if (this.formConge.invalid) return;
     this.formConge.markAllAsTouched();

    const formValue = this.formConge.value;
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    const nouveauConge: Conge = {
      dateD: formValue.dateD,
      dateF: formValue.dateF,
      raisonE: formValue.raisonE,
      status: 'En attente',
      raisonRH: '',
      dureeT: 0,
      dureeConsome: 0,
      user: {
        id: user.id,
        ...user
      },
      id: undefined
    };

    this.congeService.addConge(nouveauConge).subscribe({
      next: (createdConge) => {
        console.log('✅ Congé ajouté :', createdConge);
        if (user.id) this.loadCongesByUserId(user.id);
        this.formConge.reset();
      },
      error: (err) => {
        console.error('❌ Erreur ajout congé :', err);
      }
    });
  }

  supprimerConge(congeId: number): void {
    console.log(congeId);
    this.congeService.deleteConge(congeId).subscribe({
      next: () => {
        console.log('🗑️ Congé supprimé');
        const userId = JSON.parse(localStorage.getItem('user') || '{}')?.id;
        if (userId) this.loadCongesByUserId(userId);
      },
      error: (err) => {
        console.error('❌ Erreur suppression congé :', err);
      }
    });
  }

  onSearch(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredConge = this.conges.filter(conge =>
      conge.raisonE.toLowerCase().includes(term) 
    );
  }

  /*function to validate dateF<dateD)*/
   private futureDateValidator(): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      const date = new Date(control.value);
      if (!date) return null;
      
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      return date < today ? { pastDate: true } : null;
    };
  }

   private dateRangeValidator(group: FormGroup): ValidationErrors | null {
    const dateD = group.get('dateD')?.value;
    const dateF = group.get('dateF')?.value;

    if (!dateD || !dateF) return null;

    const startDate = new Date(dateD);
    const endDate = new Date(dateF);

    return startDate > endDate ? { dateRange: true } : null;
  }

}
