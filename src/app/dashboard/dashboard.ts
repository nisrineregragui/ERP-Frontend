import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { NgxEchartsModule, provideEchartsCore  } from 'ngx-echarts';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NgxEchartsModule,NgxEchartsModule,MatButtonModule, MatCardModule, MatIconModule, MatSelectModule, 
    MatFormFieldModule, MatTableModule, CommonModule],
  providers: [
    provideEchartsCore ({
      echarts: () => import('echarts') 
    })
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements OnInit {
  users: any[] = [];
  filteredUsers: any[] = [];

  selectedRole: string = 'ALL';

  nombrePersonnel: number = 0;
  posteCounts: { [poste: string]: number } = {};
  echartsOptions: any = {};

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getUsers().subscribe(users => {
      this.users = users;
      this.filteredUsers = users;
      this.updateStats();
    });
  }

  onRoleFilterChange(role: string): void {
    this.selectedRole = role;
    this.filteredUsers = this.selectedRole === 'ALL'
      ? this.users
      : this.users.filter(u => u.role?.typeRole === role);
    this.updateStats();
  }

  updateStats(): void {
    this.nombrePersonnel = this.filteredUsers.length;

    // calcul par poste
    this.posteCounts = {};
    this.filteredUsers.forEach(user => {
      const poste = user.poste?.poste || 'Inconnu';
      this.posteCounts[poste] = (this.posteCounts[poste] || 0) + 1;
    });

    // configuration graphique
    this.echartsOptions = {
      title: {
        text: 'Utilisateurs par poste',
        left: 'center',
      },
      tooltip: {
        trigger: 'item'
      },
      legend: {
        bottom: 'bottom',
      },
      series: [
        {
          name: 'Postes',
          type: 'pie',
          radius: '50%',
          data: Object.keys(this.posteCounts).map(key => ({
            name: key,
            value: this.posteCounts[key],
          })),
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)',
            }
          }
        }
      ]
    };
  }
  handleRoleChange(event: Event): void {
  const select = event.target as HTMLSelectElement;
  this.onRoleFilterChange(select.value);
  }

}
