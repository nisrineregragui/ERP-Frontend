import { Component, OnInit } from '@angular/core';
import { ClientService } from '../services/ClientService';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Client } from '../services/ClientService';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { Validators, ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-client',
  imports: [NgxDatatableModule,ReactiveFormsModule],
  templateUrl: './client.html',
  styleUrl: './client.css'
})
export class ClientCompenenat implements OnInit {
  clientForm: FormGroup;
  clients: Client[] = [];
  isEditing = false;
  selectedClientId?: number;

  constructor(private fb: FormBuilder, private clientService: ClientService) {
    this.clientForm = this.fb.group({
      libelle: ['']
    });
  }

  ngOnInit(): void {
    this.loadClients();
  }

  loadClients() {
    this.clientService.getAll().subscribe(data => {
      this.clients = data;
    });
  }

  onSubmit() {
    const client = this.clientForm.value;
    if (this.isEditing && this.selectedClientId != null) {
      this.clientService.update(this.selectedClientId, client).subscribe(() => {
        this.loadClients();
        this.resetForm();
      });
    } else {
      this.clientService.create(client).subscribe(() => {
        this.loadClients();
        this.resetForm();
      });
    }
  }

  editClient(client: Client) {
    this.clientForm.patchValue(client);
    this.selectedClientId = client.id;
    this.isEditing = true;
  }

  deleteClient(id: number) {
    this.clientService.delete(id).subscribe(() => {
      this.loadClients();
    });
  }

  resetForm() {
    this.clientForm.reset();
    this.isEditing = false;
    this.selectedClientId = undefined;
  }
}