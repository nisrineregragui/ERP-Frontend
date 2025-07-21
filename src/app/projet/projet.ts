import {AfterViewInit, Component, ViewChild,OnInit, ChangeDetectorRef} from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import {MatPaginator, MatPaginatorModule} from '@angular/material/paginator';
import {MatTableDataSource, MatTableModule} from '@angular/material/table';



export interface Project {
  name:string;
  dateDebut:string;
  dateFin:string;
  statut:string;
}

const MOCK_PROJECTS: Project[] = [
  {name:'Projet A',dateDebut:'2025-06-01',dateFin:'2025-07-15',statut:'En cours'},
  {name:'Projet B',dateDebut:'2025-05-10',dateFin:'2025-06-20',statut:'Terminé'},
  {name:'Projet C',dateDebut:'2025-07-20',dateFin:'2025-08-30',statut:'En attente'},
  {name:'Projet D',dateDebut:'2025-06-01',dateFin:'2025-07-15',statut:'En cours'},
  {name:'Projet E',dateDebut:'2025-05-10',dateFin:'2025-06-20',statut:'Terminé'},
  {name:'Projet F',dateDebut:'2025-07-20',dateFin:'2025-08-30',statut:'En attente'},
  {name:'Projet G',dateDebut:'2025-06-01',dateFin:'2025-07-15',statut:'En cours'},
  {name:'Projet H',dateDebut:'2025-05-10',dateFin:'2025-06-20',statut:'Terminé'},
  {name:'Projet I',dateDebut:'2025-07-20',dateFin:'2025-08-30',statut:'En attente'},
  {name:'Projet J',dateDebut:'2025-06-01',dateFin:'2025-07-15',statut:'En cours'},
  {name:'Projet K',dateDebut:'2025-05-10',dateFin:'2025-06-20',statut:'Terminé'},
  {name:'Projet L',dateDebut:'2025-07-20',dateFin:'2025-08-30',statut:'En attente'},
  {name:'Projet M',dateDebut:'2025-06-01',dateFin:'2025-07-15',statut:'En cours'},
  {name:'Projet N',dateDebut:'2025-05-10',dateFin:'2025-06-20',statut:'Terminé'},
  {name:'Projet O',dateDebut:'2025-07-20',dateFin:'2025-08-30',statut:'En attente'},
  {name:'Projet P',dateDebut:'2025-06-01',dateFin:'2025-07-15',statut:'En cours'},
  {name:'Projet Q',dateDebut:'2025-05-10',dateFin:'2025-06-20',statut:'Terminé'},
  {name:'Projet R',dateDebut:'2025-07-20',dateFin:'2025-08-30',statut:'En attente'},
  {name:'Projet S',dateDebut:'2025-06-01',dateFin:'2025-07-15',statut:'En cours'},
  {name:'Projet T',dateDebut:'2025-05-10',dateFin:'2025-06-20',statut:'Terminé'},
  {name:'Projet U',dateDebut:'2025-07-20',dateFin:'2025-08-30',statut:'En attente'},
  
];
@Component({
  selector: 'app-projet',
  imports: [MatTableModule,MatPaginatorModule],
  templateUrl: './projet.html',
  styleUrl: './projet.css'
})
export class ProjetComponent implements OnInit, AfterViewInit {
  displayedColumns = ['name', 'dateDebut', 'dateFin', 'statut'];
  dataSource = new MatTableDataSource<Project>(MOCK_PROJECTS);
  constructor(private cdr: ChangeDetectorRef) {}
  name:string | null=null;
  
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  
  ngOnInit(): void {
  const user = JSON.parse(localStorage.getItem('user') || '{}');
  this.name= user.prénom;
 
    
  }
  
  ngAfterViewInit(): void {
    this.dataSource.paginator = this.paginator;
    this.cdr.detectChanges(); 
  }

 
}




