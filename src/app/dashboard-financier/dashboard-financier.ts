// dashboard-financier.ts
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChargeService } from '../services/charge.service';
import { ProduitService } from '../services/produit';
import { Charge } from '../models/charge';
import { Produit } from '../models/produit';
import { NgxEchartsModule, provideEchartsCore } from 'ngx-echarts';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-dashboard-financier',
  standalone: true,
  imports: [CommonModule, NgxEchartsModule, MatCardModule],
  providers: [
    provideEchartsCore({
      echarts: () => import('echarts')
    })
  ],
  templateUrl: './dashboard-financier.html',
  styleUrl: './dashboard-financier.css'
})
export class DashboardFinancierComponent implements OnInit {
  charges: Charge[] = [];
  produits: Produit[] = [];

  totalCharges = 0;
  totalProduits = 0;

  chargeChartOptions: any;
  produitChartOptions: any;

  constructor(
    private chargeService: ChargeService,
    private produitService: ProduitService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.chargeService.getAllCharges().subscribe(data => {
      this.charges = data;
      this.totalCharges = data.reduce((sum, charge) => sum + charge.montant, 0);
      this.generateChargeChart();
    });

    this.produitService.getAllProduits().subscribe(data => {
      this.produits = data;
      this.totalProduits = data.reduce((sum, p) => sum + (p.prix || 0), 0);
      this.generateProduitChart();
    });
  }

  generateChargeChart(): void {
    const grouped = this.charges.reduce((acc, charge) => {
      const type = charge.typeCharge?.type || 'Inconnu';
      acc[type] = (acc[type] || 0) + charge.montant;
      return acc;
    }, {} as Record<string, number>);

    this.chargeChartOptions = {
      title: { text: 'Répartition des Charges', left: 'center' },
      tooltip: { trigger: 'item' },
      legend: { bottom: 'bottom' },
      series: [{
        type: 'pie',
        radius: '50%',
        data: Object.entries(grouped).map(([name, value]) => ({ name, value }))
      }]
    };
  }

  generateProduitChart(): void {
    const grouped = this.produits.reduce((acc, produit) => {
      const titre = produit.titule || 'Inconnu';
      acc[titre] = (acc[titre] || 0) + (produit.prix || 0);
      return acc;
    }, {} as Record<string, number>);

    this.produitChartOptions = {
      title: { text: 'Répartition des Produits', left: 'center' },
      tooltip: { trigger: 'item' },
      legend: { bottom: 'bottom' },
      series: [{
        type: 'pie',
        radius: '50%',
        data: Object.entries(grouped).map(([name, value]) => ({ name, value }))
      }]
    };
  }
}
