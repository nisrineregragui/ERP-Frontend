import { Component, OnInit } from '@angular/core';
import { UserService } from '../services/user.service';
import { NgxEchartsModule, provideEchartsCore } from 'ngx-echarts';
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
  imports: [
    CommonModule,
    NgxEchartsModule,
    MatButtonModule,
    MatCardModule,
    MatIconModule,
    MatSelectModule,
    MatFormFieldModule,
    MatTableModule,
  ],
  providers: [
    provideEchartsCore({
      echarts: () => import('echarts'),
    }),
  ],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard implements OnInit {
  users: any[] = [];
  filteredUsers: any[] = [];

  nombrePersonnel: number = 0;
  posteCounts: { [poste: string]: number } = {};
  echartsOptions: any = {};
  newUsersThisMonth: number = 0;
  usersFirstLogin: number = 0;
  displayedColumns: string[] = ['nom', 'poste', 'email'];

  constructor(private userService: UserService) {}

  ngOnInit(): void {
    this.userService.getUsers().subscribe((users) => {
      this.users = users.map((u: any) => ({
        ...u,
        prenom: u['prénom'],
      }));
      this.filteredUsers = [...this.users];
      this.updateStats();
    });
  }

  updateStats(): void {
    this.nombrePersonnel = this.filteredUsers.length;

    this.posteCounts = {};
    this.filteredUsers.forEach((user) => {
      const poste = user.poste?.poste || 'Inconnu';
      this.posteCounts[poste] = (this.posteCounts[poste] || 0) + 1;
    });

    const today = new Date();
    this.newUsersThisMonth = this.filteredUsers.filter((user) => {
      const hireDate = new Date(user.dateDembauche);
      return hireDate.getMonth() === today.getMonth() && hireDate.getFullYear() === today.getFullYear();
    }).length;

    this.usersFirstLogin = this.filteredUsers.filter(
      (user) => user.firstLogIn === false
    ).length;

    this.echartsOptions = {
      title: {
        text: 'Utilisateurs par poste',
        left: 'center',
      },
      tooltip: {
        trigger: 'item',
      },
      legend: {
        bottom: 'bottom',
      },
      series: [
        {
          name: 'Postes',
          type: 'pie',
          radius: '50%',
          data: Object.keys(this.posteCounts).map((key) => ({
            name: key,
            value: this.posteCounts[key],
          })),
          emphasis: {
            itemStyle: {
              shadowBlur: 10,
              shadowOffsetX: 0,
              shadowColor: 'rgba(0, 0, 0, 0.5)',
            },
          },
        },
      ],
    };
  }
}
