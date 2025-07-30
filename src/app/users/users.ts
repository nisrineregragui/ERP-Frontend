import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { UserService } from '../services/user.service';
import { RoleService } from '../services/role.service';
import { PosteService } from '../services/poste.service';
import { User, Role, Poste } from '../models/user';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, ValidatorFn, AbstractControl, ValidationErrors } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { FormsModule } from '@angular/forms'; 
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [NgxDatatableModule, CommonModule, ReactiveFormsModule, FormsModule,MatIconModule],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class Users implements OnInit {
  users: User[] = [];
  filteredUsers: User[] = [];
  roles: Role[] = [];
  postes: Poste[] = [];
  
  formUser!: FormGroup;
  isEdit = false;
  editUserId: number | null = null;
  isBrowser = false;
  
  searchTerm: string = ''; 
  
  constructor(
    private userService: UserService,
    private roleService: RoleService,
    private posteService: PosteService,
    private fb: FormBuilder,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {
    this.isBrowser = isPlatformBrowser(this.platformId);
  }
  
  ngOnInit(): void {
    if (this.isBrowser) {
      this.initForm();
      this.loadUsers();
      this.loadRoles();
      this.loadPostes();
    }
  }
  
  initForm(): void {
    this.formUser = this.fb.group({
      nom: ['', [Validators.required, this.nameValidator()]],
      prénom: ['', [Validators.required, this.nameValidator()]],
      email: ['', [Validators.required, Validators.email]],
      motDePass: ['', [Validators.required]],
      dateDembauche: ['', Validators.required],
      dateDeNaissance: ['', [Validators.required, this.ageValidator(18)]],
      role: ['', Validators.required],
      poste: ['', Validators.required],
      cin: ['', [Validators.required, this.cinValidator()]]
    });
  }
  
  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (data) => {
        this.users = data;
        this.filteredUsers = data;
      },
      error: (err) => console.error('Erreur de chargement des utilisateurs', err)
    });
  }
  
  loadRoles(): void {
    this.roleService.getRoles().subscribe({
      next: (data) => this.roles = data,
      error: (err) => console.error('Erreur de chargement des rôles', err)
    });
  }
  
  loadPostes(): void {
    this.posteService.getPostes().subscribe({
      next: (data) => this.postes = data,
      error: (err) => console.error('Erreur de chargement des postes', err)
    });
  }
  
  onSubmit(): void {
    if (!this.formUser.valid) {
      this.formUser.markAllAsTouched();
      return;}
      
      const formData = this.formUser.value;
      
      const userPayload: User = {
        ...formData,
        role: this.roles.find(r => r.id === +formData.role)!,
        poste: this.postes.find(p => p.id === +formData.poste)!,
        firstLogIn: true,
      };
      if (this.isEdit && this.editUserId !== null) {
        this.userService.editUser(this.editUserId, userPayload).subscribe(() => {
          this.loadUsers();
          this.cancelEdit();
        });
      } else {
        this.userService.ajoutUser(userPayload).subscribe(() => {
          this.loadUsers();
          this.formUser.reset();
        });
      }
    }
    
    onEdit(user: User): void {
      this.isEdit = true;
      this.editUserId = user.id;
      
      this.formUser.patchValue({
        nom: user.nom,
        prénom: user.prénom,
        email: user.email,
        motDePass: user.motDePass,
        dateDembauche: this.formatDateForInput(user.dateDembauche),
        dateDeNaissance: this.formatDateForInput(user.dateDeNaissance),
        role: user.role.id,
        poste: user.poste.id,
        cin: user.cin
      });
    }
    
    private formatDateForInput(date: string | Date): string {
      const d = new Date(date);
      const month = (d.getMonth() + 1).toString().padStart(2, '0');
      const day = d.getDate().toString().padStart(2, '0');
      return `${d.getFullYear()}-${month}-${day}`;
    }
    
    cancelEdit(): void {
      this.isEdit = false;
      this.editUserId = null;
      this.formUser.reset();
    }
    
    onDelete(userId: number): void {
      if (confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) {
        this.userService.deleteUser(userId).subscribe(() => {
          this.loadUsers();
        });
      }
    }
    
    onSearch(): void {
      const term = this.searchTerm.toLowerCase();
      this.filteredUsers = this.users.filter(user =>
        user.nom.toLowerCase().includes(term) ||
        user.prénom.toLowerCase().includes(term) ||
        user.email.toLowerCase().includes(term) ||
        user.cin.toLowerCase().includes(term) ||
        user.role?.typeRole?.toLowerCase().includes(term) ||
        user.poste?.poste?.toLowerCase().includes(term)
      );
    }
    
    //validate inputs functions
    
    private nameValidator(): ValidatorFn {
      return (control: AbstractControl):ValidationErrors|null=> {
        const value = control.value;
        if (!value) return null;
         const valid = /^[A-Za-z]*$/.test(value);
        return valid ? null : { pattern: true };
      };
    }
    
    private cinValidator(): ValidatorFn {
      return (control: AbstractControl):ValidationErrors|null => {
        const value = control.value;
        if (!value) return null;
        const valid = /^[a-zA-Z0-9]*$/.test(value);
        return valid ? null : { pattern: true };
      };
    }
    
    private ageValidator(minAge: number): ValidatorFn {
      return (control: AbstractControl): ValidationErrors | null => {
        const birthDate = new Date(control.value);
        if (!birthDate) return null;
        const today = new Date();
        const age = today.getFullYear() - birthDate.getFullYear();
        const monthDiff = today.getMonth() - birthDate.getMonth();
        
        if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
          return age - 1 < minAge ? { underAge: true } : null;
        }
        
        return age < minAge ? { underAge: true } : null;
      };
    }
    
    
  }
  