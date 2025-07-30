// import { Component, OnInit } from '@angular/core';
// import { ProjetService } from '../services/ProjectService';
// import { Projet } from '../models/projet';
// import { NgxDatatableModule } from '@swimlane/ngx-datatable';
// import { CommonModule } from '@angular/common';
// import { ReactiveFormsModule } from '@angular/forms';
// import { ChartOptions, ChartType } from 'chart.js';
// import { NgChartsModule } from 'ng2-charts';


// @Component({
//   selector: 'app-dashbord-projet',
//   standalone: true,
//   imports: [NgxDatatableModule, ReactiveFormsModule, CommonModule, NgChartsModule],
//   templateUrl: './dashbord-projet.html',
//   styleUrls: ['./dashbord-projet.css']
// })
// export class DashbordProjet implements OnInit {
//   projets: Projet[] = [];
//   projetsFiltres: Projet[] = [];
//   statutFiltre: string = 'Tous';

//   // ✅ Graphique
//   barChartOptions: ChartOptions = {
//     responsive: true,
//     scales: {
//       y: {
//         beginAtZero: true,
//         ticks: {
//           precision: 0,
//           stepSize: 1
//         }
//       }
//     }
//   };

//   barChartLabels: string[] = [];
//   barChartType: ChartType = 'bar';

//   barChartData = {
//     labels: [] as string[],
//     datasets: [
//       {
//         label: 'Projets actifs',
//         data: [] as number[],
//         backgroundColor: 'rgba(54, 162, 235, 0.6)'
//       }
//     ]
//   };

//   constructor(private projetService: ProjetService) {}

//   ngOnInit(): void {
//     this.projetService.getProjets().subscribe({
//       next: (data) => {
//         this.projets = data;
//         this.filtrerProjets();
//         this.prepareBurndownChart();
//       },
//       error: () => {
//         console.error('Erreur lors du chargement des projets');
//       }
//     });
//   }

//   filtrerProjets(): void {
//     if (this.statutFiltre === 'Tous') {
//       this.projetsFiltres = this.projets;
//     } else {
//       this.projetsFiltres = this.projets.filter(
//         p => p.statut?.toLowerCase() === this.statutFiltre.toLowerCase()
//       );
//     }
//   }

//   changerFiltre(statut: string): void {
//     this.statutFiltre = statut;
//     this.filtrerProjets();
//   }

//   prepareBurndownChart(): void {
//     if (!this.projets || this.projets.length === 0) {
//       this.barChartLabels = [];
//       this.barChartData.datasets[0].data = [];
//       return;
//     }

//     const currentYear = new Date().getFullYear();
//     const months = ['Jan', 'Fév', 'Mar', 'Avr', 'Mai', 'Juin', 'Juil', 'Août', 'Sep', 'Oct', 'Nov', 'Déc'];
//     this.barChartLabels = months;

//     const projetsParMois = new Array(12).fill(0);

//     this.projets.forEach(projet => {
//       if (!projet.dateD || !projet.dateF) return;

//       const start = new Date(projet.dateD);
//       const end = new Date(projet.dateF);

//       if (start.getFullYear() !== currentYear && end.getFullYear() !== currentYear) return;

//       let startMonth = start.getFullYear() === currentYear ? start.getMonth() : 0;
//       let endMonth = end.getFullYear() === currentYear ? end.getMonth() : 11;

//       for (let m = startMonth; m <= endMonth; m++) {
//         projetsParMois[m]++;
//       }
//     });

//     this.barChartData = {
//       labels: this.barChartLabels,
//       datasets: [{
//         label: 'Projets actifs',
//         data: projetsParMois,
//         backgroundColor: 'rgba(54, 162, 235, 0.6)'
//       }]
//     };
//   }
// }
