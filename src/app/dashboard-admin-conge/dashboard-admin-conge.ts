import { Component, OnInit } from '@angular/core';
import { AdminDashboardCongeService, CongeEnCoursDTO, CongeStats } from '../services/admin-dashboard-conge';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-dashboard-admin',
  imports: [MatButtonModule, MatCardModule, MatIconModule, MatSelectModule, 
    MatFormFieldModule, MatTableModule, CommonModule],
    templateUrl: './dashboard-admin-conge.html',
    styleUrl: './dashboard-admin-conge.css'
  })
  export class DashboardAdminCongeComponent implements OnInit {
    stats: CongeStats | null = null;
    error: string | null = null;
    total: number | null = null;
    accepte: number | null = null;
    refuse: number | null = null;
    en_attente: number | null = null;
    en_cours: number | null = null;
    employesConcerneAnnee: number | null = null;
    congeRestantParEmploye: { [key: string]: number } | null = null;
    parMois: { [key: string]: number } | null = null;
    parEmployeCurrentYear: { [key: string]: number } | null = null;
    currentYear = new Date().getFullYear();
    selectedYear = this.currentYear;
    years: number[] = [];
    employesEnCongesEnCours:{[key:string]:CongeEnCoursDTO[]} | null=null;
    
    //chart properties
    chartData: any[] = [];
    columnNames = ['Month', 'Value'];
    options = {
      title: 'Data by Month',
      hAxis: { title: 'Month' },
      vAxis: { title: 'Value' },
      legend: 'none',
      colors: ['#4285F4'], 
      chartArea: { width: '70%' },
      animation: {
        duration: 1000,
        easing: 'out',
        startup: true
      }
    };
    
    private pieColors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
    employeePieData: any[] = [];
    employeePieSegments: any[] = [];
    
    constructor(private adminDashboardCongeService: AdminDashboardCongeService,private router :Router) {}
    
    ngOnInit(): void {
      this.generateYearOptions();
      this.loadStats(this.selectedYear);
      
      
      
    }
    
    private generateYearOptions(): void {
      const startYear = this.currentYear - 10;
      const endYear = this.currentYear;
      
      for (let year = startYear; year <= endYear; year++) {
        this.years.push(year);
      }
      
      this.years.sort((a, b) => b - a);
    }
    
    loadStats(year: number): void {
      this.selectedYear = year;
      this.resetStats();
      
      this.adminDashboardCongeService.getCongeStats(year).subscribe({
        next: (data) => {
          this.stats = data;
          this.total = data.total;
          this.accepte = data.accepte;
          this.refuse = data.refuse;
          this.en_attente = data.enAttente;
          this.en_cours = data.enCours;
          this.employesConcerneAnnee = data.employesConcerneAnnee;
          this.congeRestantParEmploye = data.congeRestantParEmploye;
          this.parMois = data.parMois;
          this.parEmployeCurrentYear = data.parEmployeCurrentYear;
          this.prepareEmployeePieChart();
          this.employesEnCongesEnCours=data.employesEnCongesEnCours;
          console.log("Employe en cours avec id",this.employesEnCongesEnCours);
        },
        error: (err) => {
          console.error('Error loading Stats API', err);
          this.error = 'Erreur lors du chargement des statistiques';
        }
      });
    }
    
    private resetStats(): void {
      this.stats = null;
      this.total = null;
      this.accepte = null;
      this.refuse = null;
      this.en_attente = null;
      this.en_cours = null;
      this.employesConcerneAnnee = null;
      this.congeRestantParEmploye = null;
      this.parMois = null;
      this.parEmployeCurrentYear = null;
      this.employeePieData = [];
      this.employeePieSegments = [];
    }
    
    onYearChange(event: any): void {
      const selectedYear = Number(event.value);
      if (!isNaN(selectedYear)) {
        this.loadStats(selectedYear);
      }
      console.log("Current Year :",this.currentYear);
      console.log("Selected Year",this.selectedYear);
    }
    
    
    pourcentage(a: number): number {
      return Math.round(a * 100 / 18);
    }
    
    getProgressClass(value: number): string {
      if (value > 14) return 'high';
      if (value > 5) return 'medium';
      return 'low';
    }
    
    checkValue(value?: number): number {
      if (!value || value < 0) {
        return 0;
      }
      return value;
    }
    
    getSortedMonths(): string[] {
      if (!this.parMois) return [];
      return Object.keys(this.parMois).sort((a, b) => {
        return new Date(a).getTime() - new Date(b).getTime();
      });
    }
    
    formatMonth(monthStr: string): string {
      const [year, month] = monthStr.split('-');
      const date = new Date(parseInt(year), parseInt(month) - 1);
      return date.toLocaleDateString('fr-FR', { month: 'long' });
    }
    
    getBarWidth(value: number): number {
      if (!this.parMois || !value) return 0;
      return value;
    }
    
    // Pie chart methods
    prepareEmployeePieChart(): void {
      if (!this.parEmployeCurrentYear) return;
      
      const total = Object.values(this.parEmployeCurrentYear).reduce((sum, value) => sum + value, 0);
      
      this.employeePieData = Object.entries(this.parEmployeCurrentYear).map(([name, value], index) => ({
        name,
        value,
        color: this.pieColors[index % this.pieColors.length],
        percentage: total > 0 ? (value / total) * 100 : 0
      }));
      
      this.generatePieSegments();
    }
    
    generatePieSegments(): void {
      let cumulativeOffset = 0;
      const circumference = 2 * Math.PI * 80; 
      
      this.employeePieSegments = this.employeePieData.map(item => {
        const segmentLength = (item.percentage / 100) * circumference;
        const segment = {
          color: item.color,
          dashArray: `${segmentLength} ${circumference}`,
          dashOffset: -cumulativeOffset
        };
        cumulativeOffset += segmentLength;
        return segment;
      });
    } 
    
    calculateDuration(startDate: string, endDate: string): number {
      const start = new Date(startDate);
      const end = new Date(endDate);
      const diffTime = Math.abs(end.getTime() - start.getTime());
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1;
    }
    
    scrollToCurrentLeaves() {
      const element = document.getElementById('currentLeavesTable');
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
    
    navigateToApprovedLeaves() {
      console.log("Button khdam");
      this.router.navigate(['/gestion-conge'], { 
        queryParams: { status: 'Approuvé' } 
      });
    }
    
    navigateToRefusedLeaves() {
      console.log("Button khdam");
      this.router.navigate(['/gestion-conge'], { 
        queryParams: { status: 'Refusé' } 
      });
    }
    
    navigateToPendingLeaves() {
      console.log("Button khdam");
      this.router.navigate(['/gestion-conge'], { 
        queryParams: { status: 'En attente' } 
      });
    }
    
    navigateToAllLeaves(){
      console.log("ANA KKHDAAAM");
      this.router.navigate(['/gestion-conge'],{queryParams:{status: 'all'}});
    }
  }