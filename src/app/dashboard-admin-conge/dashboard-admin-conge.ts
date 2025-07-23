
import { Component, OnInit } from '@angular/core';
import { AdminDashboardCongeService, CongeStats } from '../services/admin-dashboard-conge';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { CommonModule } from '@angular/common';



@Component({
  selector: 'app-dashboard-admin',
  imports: [MatButtonModule,MatCardModule,MatIconModule,MatSelectModule,MatFormFieldModule,MatTableModule,CommonModule],
  templateUrl: './dashboard-admin-conge.html',
  styleUrl: './dashboard-admin-conge.css'
})
export class DashboardAdminCongeComponent implements OnInit{
  
  stats: CongeStats | null =null;
  error: String | null=null;
  total :number | null=null;
  accepte :number | null=null;
  refuse :number | null=null;
  en_attente:number | null=null;
  en_cours:number |null =null;
  employesConcerneAnnee  :number | null=null;
  currentYear = new Date().getFullYear();
  congeRestantParEmploye : { [key: string]: number } | null=null;
  parMois : { [key: string]: number } | null=null;
  parEmployeCurrentYear: { [key: string]: number } | null=null; 
  
  
  
  
  constructor(private adminDashboardCongeService : AdminDashboardCongeService){}
  ngOnInit(): void {
    this.adminDashboardCongeService.getCongeStats().subscribe({
      next:(data)=>{
        this.stats=data;
        this.total=data.total;
        this.accepte=data.accepte;
        this.refuse=data.refuse;
        this.en_attente=data.enAttente;
        this.en_cours=data.enCours;
        this.employesConcerneAnnee =data.employesConcerneAnnee;
        this.congeRestantParEmploye=data.congeRestantParEmploye;
        this.parMois=data.parMois;
        this.parEmployeCurrentYear=data.parEmployeCurrentYear;
        this.prepareEmployeePieChart();
        
        
      },
      error:(err)=>{
        console.error('Error loadings Stats API', err);
        this.error = 'Erreur lors du chargement des statistiques';
      }
      
    })

    
    
    
    
  }
  pourcentage(a: number): number {
    return Math.round(a*100/18);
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
/*chart 1*/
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

//charrt 2(circulaire)
private pieColors = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#06b6d4'];
employeePieData: any[] = [];
employeePieSegments: any[] = [];

prepareEmployeePieChart(): void {
  if (!this.parEmployeCurrentYear) return;

  const total = Object.values(this.parEmployeCurrentYear).reduce((sum, value) => sum + value, 0);
  
  //legende
  this.employeePieData = Object.entries(this.parEmployeCurrentYear).map(([name, value], index) => ({
    name,
    value,
    color: this.pieColors[index % this.pieColors.length],
    percentage: total > 0 ? (value / total) * 100 : 0
  }));

  //segments pour cercle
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
}
