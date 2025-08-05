import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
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
import { ApiService} from '../services/api';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatTooltipModule } from '@angular/material/tooltip';

export interface Conge {
  id: number;
  dateD: string; 
  dateF: string;
  status: string;
  raisonE: string;
  raisonRH: string;    
}
export interface JourOff {
  libelle: string;
  date?: string;
  jour?: number;  
  mois?: number;  
  type?:string;
  annee?:string;
}

@Component({
  selector: 'app-dashboard-emp-conge',
  standalone: true,
  imports: [
    CommonModule, FormsModule, MatFormField, MatButtonModule, 
    MatCardModule, MatIconModule, MatSelectModule, MatFormFieldModule, 
    MatTableModule, MatProgressBarModule, MatDividerModule, NgxEchartsModule,MatToolbarModule,MatTooltipModule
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
  constructor(private congeService: CongeService, private apiService: ApiService, private cdr : ChangeDetectorRef) {}
  
  id: number | null = null;
  conges: Conge[] = []; 
  size: number =0;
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
  currentMonth: Date = new Date();
  holidays: JourOff[] = []; 
  calendarDays: any[] = [];
  soldeActuel: number = 0;
  soldeAttenduFinAnnee: number = 0;
  
  
  
  // echharts options
  chartOptions: any;
  chartInitOpts = {
    renderer: 'canvas',
    width: 'auto',
    height: '350'
  };
  ngOnInit(): void {
    this.generateYearOptions();
    
    if (typeof localStorage !== 'undefined') {
      const user = JSON.parse(localStorage.getItem('user') || '{}');
      this.id = user.id;
      this.employeeName = user.name || 'Employé';
    } else {
      this.id = null;
      this.employeeName = 'Employé';
    }
    
    const today = new Date();
    this.selectedYear = this.currentYear;
    this.currentMonth = new Date(this.selectedYear, new Date().getMonth(), 1);
    
    
    this.generateCalendar();
    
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
          // this.prepareChartData();
          this.loadHolidays();
          setTimeout(() => {
            this.prepareChartData();
          }, 0);
          
        },
        error: (err) => {
          console.error('Erreur lors du chargement des congés', err);
          this.loadHolidays();
          this.prepareChartData();
        }
      });
    } else {
      this.loadHolidays();
    }
    
    this.loadCongebyID();
    
  }
  
  loadCongebyID(){
    if (this.id !== null) {
      this.congeService.getSolde(this.id).subscribe({
        next: (data) => {
          this.soldeActuel = data.soldeActuel;
          this.soldeAttenduFinAnnee = data.soldeAttenduFinAnnee;
          console.log("Conge Solde Data", data)
        },
        error: (err) => {
          console.error("Erreur lors de la récupération du solde", err);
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
      
      const currentMonthIndex = new Date().getMonth();
      this.currentMonth = new Date(this.selectedYear, currentMonthIndex, 1);
      
      this.loadCongeData();
      this.calculateRemainingDays();
      this.prepareChartData();
      this.generateCalendar();
    }
  }
  
  prepareChartData(): void {
    console.log('Preparing chart data with leaves count:', this.conges.length);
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
    this.cdr.detectChanges();
  }
  getRemainingDaysColor(): string {
    if (this.remainingDays <= 5) {
      return 'warn'; 
    }
    return 'primary'; 
  }
  
  /*calendrier*/
  
  loadHolidays(): void {
    this.apiService.getOffDays().subscribe({
      next: (data) => {
        this.holidays = data;
        this.generateCalendar();
      },
      error: (err) => console.error('Erreur chargement jours fériés', err)
    });
  }
  
  isHoliday(date: Date): number {
    for (let h of this.holidays) {
      if (h.type === 'W') {
        //wdc abouyt year
        if (h.jour === date.getDate() && h.mois === date.getMonth() + 1) {
          return 1; //national day
        }
      } else if (h.type === 'D') {
        //must exactly match the year
        const holidayYear = h.annee ? parseInt(h.annee) : undefined;
        if (
          h.jour === date.getDate() &&
          h.mois === date.getMonth() + 1 &&
          holidayYear === date.getFullYear()
        ) {
          return 2; //religious day 
        }
      }
    }
    return 0;
  }
  
  
  generateCalendar(): void {
    const currentYear = this.currentMonth.getFullYear();
    const currentMonth = this.currentMonth.getMonth();
    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    //prev month
    const prevMonthDays = firstDay.getDay() === 0 ? 6 : firstDay.getDay() - 1;
    this.calendarDays = [];
    //prev month days
    for (let i = prevMonthDays; i > 0; i--) {
      const day = new Date(currentYear, currentMonth, -i + 1);
      this.calendarDays.push(this.createCalendarDay(day, false));
    }
    //current month days
    for (let i = 1; i <= lastDay.getDate(); i++) {
      const day = new Date(currentYear, currentMonth, i);
      this.calendarDays.push(this.createCalendarDay(day, true));
    }
    //next month days
    const nextMonthDays = 7 - (lastDay.getDay() === 0 ? 7 : lastDay.getDay());
    for (let i = 1; i <= nextMonthDays; i++) {
      const day = new Date(currentYear, currentMonth + 1, i);
      this.calendarDays.push(this.createCalendarDay(day, false));
    }
  }
  
  createCalendarDay(date: Date, isCurrentMonth: boolean): any {
    const leaveDates = this.extractLeaveDates();
    return {
      date: date,
      isCurrentMonth: isCurrentMonth,
      isWeekend: date.getDay() === 0 || date.getDay() === 6,
      isHoliday: this.isHoliday(date),
      isOnLeave: this.isOnLeave(date, leaveDates)
    };
  }
  isOnLeave(date: Date, leaveDates: Date[]): boolean {
    return leaveDates.some(d => 
      d.toDateString() === date.toDateString()
    );
  }
  
  previousMonth(): void {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() - 1,
      1
    );
    this.generateCalendar(); 
  }
  
  nextMonth(): void {
    this.currentMonth = new Date(
      this.currentMonth.getFullYear(),
      this.currentMonth.getMonth() + 1,
      1
    );
    this.generateCalendar(); 
  }
  getDayTooltip(day: any): string {
    let tooltip = '';
    if (day.isHoliday) {
      const holiday = this.holidays.find(h => {
        const matchesDate = h.jour === day.date.getDate() && 
        h.mois === day.date.getMonth() + 1;
        
        if (h.type === 'W') return matchesDate;
        if (h.type === 'D') return matchesDate && h.annee === day.date.getFullYear();
        return false;
      });
      
      tooltip += holiday?.libelle || 'Jour férié';
      tooltip += ` (${holiday?.type === 'W' ? 'National' : 'Religieux'})`;
    }
    
    if (day.isOnLeave) {
      if (tooltip) tooltip += '\n';
      tooltip += 'Jour de congé';
    }
    
    return tooltip || 'Jour normal';
  }
  extractLeaveDates(): Date[] {
    const leaveDates: Date[] = [];
    const approvedLeaves = this.conges.filter(c => c.status === "Approuvé");
    
    approvedLeaves.forEach(leave => {
      const start = new Date(leave.dateD);
      const end = new Date(leave.dateF);
      
      for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
        leaveDates.push(new Date(d));
      }
    });
    
    return leaveDates;
  }
  
  
}