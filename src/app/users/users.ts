import { Component, OnInit, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser, CommonModule } from '@angular/common';
import { UserService } from '../services/user.service';
import { RoleService } from '../services/role.service';
import { PosteService } from '../services/poste.service';
import { User, Role, Poste } from '../models/user';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [NgxDatatableModule, CommonModule, ReactiveFormsModule],
  templateUrl: './users.html',
  styleUrls: ['./users.css']
})
export class Users implements OnInit {
  users: User[] = [];
  roles: Role[] = [];
  postes: Poste[] = [];

  formUser!: FormGroup;
  isEdit = false;
  editUserId: number | null = null;
  isBrowser = false;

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
      nom: ['', Validators.required],
      prénom: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      motDePass: ['', Validators.required],
      dateDembauche: ['', Validators.required],
      dateDeNaissance: ['', Validators.required],
      role: ['', Validators.required],
      poste: ['', Validators.required],
      cin: ['', Validators.required]
    });
  }

  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (data) => this.users = data,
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
    if (!this.formUser.valid) return;

    const formData = this.formUser.value;

    const userPayload: User = {
      ...formData,
      role: this.roles.find(r => r.id === +formData.role)!,
      poste: this.postes.find(p => p.id === +formData.poste)!,
      firstLogIn: true,
      id: this.editUserId ?? 0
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
      dateDembauche: user.dateDembauche,
      dateDeNaissance: user.dateDeNaissance,
      role: user.role.id,
      poste: user.poste.id,
      cin: user.cin
    });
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
}
