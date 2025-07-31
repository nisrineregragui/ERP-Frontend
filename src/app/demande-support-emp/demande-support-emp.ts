import { Component, OnInit } from '@angular/core';
import { init } from 'echarts';
import { DemandeSupport, DemandeSupportService, User } from '../services/demande-support-service';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { DemandeSupportDialogComponent } from '../demande-support-dialog-component/demande-support-dialog-component';
import { MatDialog } from '@angular/material/dialog';

@Component({
  selector: 'app-demande-support-emp',
  imports: [NgxDatatableModule,CommonModule,MatIcon,FormsModule],
  templateUrl: './demande-support-emp.html',
  styleUrl: './demande-support-emp.css'
})
export class DemandeSupportEmpComponent implements OnInit {
  constructor(private demandeSupportService : DemandeSupportService, private dialog: MatDialog){}
ngOnInit(): void {
  if (typeof window !== 'undefined') {
       const employee = JSON.parse(localStorage.getItem('user') || '{}');
       console.log("Employee connected data :  ", employee);
       this.id=employee.id;}
  
       this.loadDemandeSupport();
       this.filterDemandes();
    
}

  /*variables*/
  demandeSupport:DemandeSupport[] | null=null; /*toutes les demandes de l'utilisateur*/
  id : number | null=null;
  message_succes :string ='';
  message_error :string ='';


  /* end of variables*/
  
  loadDemandeSupport(){
    if(this.id){
    this.demandeSupportService.getDemandeSupportById(this.id).subscribe({
      next:(data)=>{
        this.demandeSupport=data;
        this.filterDemandes();
        console.log("Demande Support : ",this.demandeSupport);
        console.log("Filter : ",this.filterDemandes());
      },
      error:(err)=>{
          console.log("Erreur ", err);
          console.log("Erreur lors du subscribe");
      }
})
}

}

setFeedback(feedback :string,idDemande: number){
  if (!this.id) {
    console.warn('Aucun ID de demande spécifié');
    return;
  }
  this.demandeSupportService.setFeedBack(feedback,idDemande).subscribe({
    next:(data)=>{
      console.log("Updated data after feedback",data);
      this.message_succes="Merci pour votre retour, l'opération a été complétée avec succès. ";
       this.loadDemandeSupport();
       this.filterDemandes();
    },
    error:(err)=>{
      console.log("Update feedback has failed !! ===>  ",err);
      this.message_error="Une erreur est survenue lors de l'envoi de votre Feedback. "

}})
}

createDemande(demande : DemandeSupport){
  this.demandeSupportService.createDemande(demande).subscribe({
    next:(data)=>{
      console.log("Demande created sucessfully : ",data );
      this.message_succes ='Demande de support créee avec succès.';
       this.loadDemandeSupport();
       this.filterDemandes();
    },
    error:(err)=>{
      console.log("Demande Creation has failed : ===> ",err);
      this.message_error ='Demande de support a échoué.';

    }
  })
  
}


relancerDemande(idDemande : number){
  this.demandeSupportService.relancerDemande(idDemande).subscribe({
    next:(data)=>{
      console.log("relancerDemande : Success : ",data );
      this.message_succes ='Votre Demande a été relancée avec succès';
       this.loadDemandeSupport();
       this.filterDemandes();
    },
    error:(err)=>{
      console.log("relancerDemande : Fail : ===> ",err);
      this.message_error ='Votre demande de relance a échoué ! ';

    }
  })

}
setSatisfaction(satisfaction :number,idDemande: number){
  if (!this.id) {
    console.warn('Aucun ID de demande spécifié');
    return;
  }
  
  this.demandeSupportService.setSatisfaction(satisfaction,idDemande).subscribe({
    next:(data)=>{
      if(data.statut=== 'Terminée'){
      console.log("Updated data after Satisfaction",data);
      this.message_succes="Merci pour votre retour, l'opération a été complétée avec succès. ";
       this.loadDemandeSupport();
       this.filterDemandes();
      }
      else{
        console.log("Votre demande n'est pas encore terminée");
        this.message_error="Votre demande n'est pas encore terminée";

      }
    },
    error:(err)=>{
      console.log("Update Satisfaction has failed !! ===>  ",err);
      this.message_error="Une erreur est survenue lors de l'envoi de votre Avis. "

}})
}
  

feedbackInput: string = '';
editingFeedbackIndex: number | null = null;

editFeedback(currentFeedback: string, index: number) {
  this.feedbackInput = currentFeedback || '';
  this.editingFeedbackIndex = index;
}

saveFeedback(demandeId: number) {
  if (!this.feedbackInput.trim()) {
    this.editingFeedbackIndex = null;
    return;
  }

  this.demandeSupportService.setFeedBack(this.feedbackInput, demandeId).subscribe({
    next: (updated) => {
      console.log('Feedback saved:', updated);
      this.message_succes = 'Feedback bien enregistré.';
      this.loadDemandeSupport(); 
      this.editingFeedbackIndex = null;
    },
    error: (err) => {
      console.log('Erreur en sauvegardant le feedback : ', err);
      this.message_error = 'Échec de l\'enregistrement du feedback.';
      this.editingFeedbackIndex = null;
    }
  });
}

/*pagination*/
currentPage = 1;
itemsPerPage = 10;
// Calculate total pages
get totalPages(): number {
  if(this.demandeSupport){
  return Math.ceil(this.demandeSupport.length / this.itemsPerPage);
  }
  return 0;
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
onPage(event: any): void {
  this.currentPage = event.offset + 1;
}

/*filter*/
filteredDemandes: any[] = [];
selectedStatus = 'all';
searchQuery = '';


filterDemandes() {
  if (this.demandeSupport) {
    console.log("Inside");
    const normalizedSearch = (this.searchQuery ?? '').toString().trim().toLowerCase();

    this.filteredDemandes = this.demandeSupport.filter(demande => {
      const matchesStatus =
        this.selectedStatus === 'all' || demande.statut === this.selectedStatus;

      const ref = String(demande.refDemandeInitiale ?? '').toLowerCase();
      const idAsString = demande.id?.toString() ?? '';
      const description = (demande.description ?? '').toLowerCase();

      const matchesSearch =
        normalizedSearch === '' ||
        ref.includes(normalizedSearch) ||
        idAsString.includes(normalizedSearch) ||
        description.includes(normalizedSearch); 

      return matchesStatus && matchesSearch;
    });

    this.currentPage = 1;
  }
}



resetFilters() {
  this.selectedStatus = 'all';
  this.searchQuery = '';
  this.filterDemandes();
  console.log("Reset working");
}

getStatusText(status: string): string {
  switch(status) {
    case 'pending': return 'En attente';
    case 'approved': return 'Terminée';
    case 'rejected': return 'Rejeté';
    default: return status;
  }
}

openCreateForm(): void {
  const dialogRef = this.dialog.open(DemandeSupportDialogComponent, {
    width: '800px',
    disableClose: true
  });

   dialogRef.afterClosed().subscribe((result) => {
    if (result && this.id) {
      const demandeWithId = {
        ...result,
        employe: { id: this.id } 
      };
      this.createDemande(demandeWithId);
    }
  });
}




}
