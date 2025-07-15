import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { User,Role,Poste } from '../models/user';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { RoleService } from '../services/role.service';
import { PosteService } from '../services/poste.service';

@Component({
  selector: 'app-users',
  imports: [ NgxDatatableModule ],
  templateUrl: './users.html',
  styleUrl: './users.css'
})
export class Users implements OnInit {
  users: User[] = [];
  roles: Role[] = [];
  postes: Poste[] = [];

  constructor(private userService: UserService , private roleService: RoleService, private posteService: PosteService) {}

  ngOnInit() {
    this.loadUsers();
    this.loadRoles();
    this.loadPostes();
  }

  loadRoles(){
    this.roleService.getRoles().subscribe(data => {
      this.roles = data;
    });
  }

  loadPostes(){
    this.posteService.getPostes().subscribe(data => {
      this.postes = data;
    });
  }

  loadUsers() {
    this.userService.getUsers().subscribe(data => {
      this.users = data;
    });
  }

  onDelete(userId: number) {
    if (confirm('Voulez-vous vraiment supprimer cet utilisateur ?')) {
      this.userService.deleteUser(userId).subscribe(() => {
        this.loadUsers(); 
      });
    }
  }

  
  formUser: any = {
    nom: '',
    prénom: '',
    email: '',
    cin: '',
    dateDembauche: '',
    dateDeNaissance: '',
    role: { id: null },
    poste: { id: null }
  };
  
  selectedUser: User | null = null;
  
  
  onSubmit() {
    if (this.selectedUser) {
      this.userService.editUser(this.selectedUser.id!, this.formUser).subscribe(() => {
        this.resetForm();
        this.loadUsers();
      });
    } else {
      this.userService.ajoutUser(this.formUser).subscribe(() => {
        this.resetForm();
        this.loadUsers();
      });
    }
  }
  
  onEdit(user: User) {
    this.selectedUser = user;
    this.formUser = JSON.parse(JSON.stringify(user)); 
  }
  
  resetForm() {
    this.selectedUser = null;
    this.formUser = {
      nom: '',
      prénom: '',
      email: '',
      cin: '',
      dateDembauche: '',
      dateDeNaissance: '',
      role: { id: null },
      poste: { id: null }
    };
  }
  
}



