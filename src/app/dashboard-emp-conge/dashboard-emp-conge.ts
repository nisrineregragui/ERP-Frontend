import { Component, OnInit } from '@angular/core';
import { CongeService } from '../services/conge.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatFormField, MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatTableModule } from '@angular/material/table';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatDividerModule } from '@angular/material/divider';
import { NGX_ECHARTS_CONFIG, NgxEchartsModule } from 'ngx-echarts';
import * as echarts from 'echarts';

export interface Conge {
  id: number;
  dateD: string; 
  dateF: string;
  status: string;
  raisonE: string;
  raisonRH: string;    
}

@Component({
  selector: 'app-dashboard-emp-conge',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatFormField, MatButtonModule, 
    MatCardModule, MatIconModule, MatSelectModule, MatFormFieldModule, 
    MatTableModule, MatProgressBarModule, MatDividerModule, NgxEchartsModule
  ],
  providers: [
    {
      provide: NGX_ECHARTS_CONFIG,
      useFactory: () => ({ echarts: () => import('echarts') })
    }
  ],
  templateUrl: './dashboard-emp-conge.html',
  styleUrl: './dashboard-emp-conge.css'
})
export class DashboardEmpCongeComponent implements OnInit {
  constructor(private congeService: CongeService) {}
  
  id: number | null = null;
  conges: Conge[] = []; 
  size: number | null = null;
  congesApprouves: number = 0;
  congesRefuses: number = 0;
  congesEnAttente: number = 0;
  filteredDemandes: any[] = [];
  selectedStatus = 'all';
  currentPage = 1;
  itemsPerPage = 10;
  years: number[] = [];
  currentYear = new Date().getFullYear();
  selectedYear = this.currentYear;
  employeeName: string = '';
  remainingDays: number = 18;
  totalDays: number = 18; 

  // echharts options
  chartOptions: any;
  chartInitOpts = {
    renderer: 'canvas',
    width: 'auto',
    height: '350'
  };
  
  ngOnInit(): void {
    this.generateYearOptions();
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    this.id = user.id;
    this.employeeName = user.name || 'Employé';
    
    if (this.id !== null) {
      this.congeService.getCongeById(this.id).subscribe({
        next: (data: any) => {
          this.conges = Array.isArray(data)
          ? data.map(c => ({
            id: c.id,
            dateD: c.dateD,
            dateF: c.dateF,
            status: c.status,
            raisonE: c.raisonE,
            raisonRH: c.raisonRH
          }))
          : [{
            id: data.id,
            dateD: data.dateD,
            dateF: data.dateF,
            status: data.status,
            raisonE: data.raisonE,
            raisonRH: data.raisonRH
          }];
          
          this.loadCongeData();
          this.calculateRemainingDays();
          this.prepareChartData();
        },
        error: (err) => {
          console.error('Erreur lors du chargement des congés', err);
        }
      });
    }
  }
  
  calculateRemainingDays(): void {
    let usedDays = 0;
    
    const approvedLeaves = this.conges.filter(c => 
      c.status === "Approuvé" && 
      new Date(c.dateD).getFullYear() === this.selectedYear
    );
    
    approvedLeaves.forEach(leave => {
      const startDate = new Date(leave.dateD);
      const endDate = new Date(leave.dateF);
      const timeDiff = endDate.getTime() - startDate.getTime();
      const dayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
      usedDays += dayDiff;
    });
    
    this.remainingDays = Math.max(0, this.totalDays - usedDays);
  }
  
  getProgressPercentage(): number {
    return (this.remainingDays / this.totalDays) * 100;
  }
  
  getProgressColor(): string {
    const percentage = this.getProgressPercentage();
    if (percentage > 50) return 'primary';
    if (percentage > 25) return 'accent';
    return 'warn';
  }
  
  loadCongeData() {
    const congesOfYear = this.conges.filter(c => {
      const year = new Date(c.dateD).getFullYear();
      return year === this.selectedYear;
    });
    
    this.size = congesOfYear.length;
    this.congesApprouves = congesOfYear.filter(c => c.status === "Approuvé").length;
    this.congesRefuses = congesOfYear.filter(c => c.status === "Refusé").length;
    this.congesEnAttente = congesOfYear.filter(c => c.status === "En attente").length;
    this.filteredDemandes = [...congesOfYear];
  }
  
  filterDemandes() {
    this.filteredDemandes = this.conges.filter(demande => {
      const matchesStatus = this.selectedStatus === 'all' || demande.status === this.selectedStatus;
      return matchesStatus;
    });
    this.currentPage = 1;
  }
  
  getStatusText(status: string): string {
    switch(status) {
      case 'pending': return 'En attente';
      case 'approved': return 'Approuvé';
      case 'rejected': return 'Rejeté';
      default: return status;
    }
  }
  
  get totalPages(): number {
    return Math.ceil(this.filteredDemandes.length / this.itemsPerPage);
  }
  
  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }
  
  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }
  
  generateYearOptions(): void {
    const startYear = this.currentYear - 10;
    const endYear = this.currentYear;
    
    for (let year = startYear; year <= endYear; year++) {
      this.years.push(year);
    }
    
    this.years.sort((a, b) => b - a);
  }
  
  onYearChange(event: any): void {
    const selectedYear = Number(event.value);
    if (!isNaN(selectedYear)) {
      this.selectedYear = selectedYear;
      this.loadCongeData();
      this.calculateRemainingDays();
      this.prepareChartData();
    }
  }
  prepareChartData(): void {
    const months = [
      'Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin',
      'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'
    ];
    
    const monthlyData = months.map(() => 0);
    //consuummed days only approuved
    const approvedLeaves = this.conges.filter(c => 
      c.status === "Approuvé" && 
      new Date(c.dateD).getFullYear() === this.selectedYear
    );
    
    approvedLeaves.forEach(leave => {
      const startDate = new Date(leave.dateD);
      const endDate = new Date(leave.dateF);
      const month = startDate.getMonth();
      
      const timeDiff = endDate.getTime() - startDate.getTime();
      const dayDiff = Math.ceil(timeDiff / (1000 * 3600 * 24)) + 1;
      
      monthlyData[month] += dayDiff;
    });

    //chart options
    this.chartOptions = {
      tooltip: {
        trigger: 'axis',
        formatter: (params: any) => {
          return `${params[0].axisValue}: ${params[0].data} jour${params[0].data !== 1 ? 's' : ''}`;
        }
      },
      xAxis: {
        type: 'category',
        data: months,
        axisLabel: {
          rotate: 45
        }
      },
      yAxis: {
        type: 'value',
        name: 'Jours de congé',
        min: 0,
        max: 18, //waiting for the api of (consulter solde restant)
        minInterval: 1,
        axisLine: {
          show: true
        },
        axisTick: {
          show: true
        },
        splitLine: {
          show: true
        }
      },
      series: [{
        name: 'Jours consommés',
        data: monthlyData,
        type: 'line',
        smooth: true,
        lineStyle: {
          width: 3,
          color: '#3f51b5'
        },
        itemStyle: {
          color: '#3f51b5'
        },
        areaStyle: {
          color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
            {
              offset: 0,
              color: 'rgba(63, 81, 181, 0.5)'
            },
            {
              offset: 1,
              color: 'rgba(63, 81, 181, 0.1)'
            }
          ])
        },
        showSymbol: true,
        symbol: 'circle',
        symbolSize: 8,
        connectNulls: true
      }],
      grid: {
        left: '3%',
        right: '4%',
        bottom: '3%',
        containLabel: true,
        show: true
      }
    };
  }
  getRemainingDaysColor(): string {
    if (this.remainingDays <= 5) {
      return 'warn'; 
    }
    return 'primary'; 
  }
  
  
}