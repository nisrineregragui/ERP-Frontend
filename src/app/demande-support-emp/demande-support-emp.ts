import { Component, OnInit } from '@angular/core';
import { init } from 'echarts';
import { DemandeSupport, DemandeSupportService, User } from '../services/demande-support-service';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CommonModule } from '@angular/common';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-demande-support-emp',
  imports: [NgxDatatableModule,CommonModule,MatIcon],
  templateUrl: './demande-support-emp.html',
  styleUrl: './demande-support-emp.css'
})
export class DemandeSupportEmpComponent implements OnInit {
  constructor(private demandeSupportService : DemandeSupportService){}
ngOnInit(): void {
  if (typeof window !== 'undefined') {
       const employee = JSON.parse(localStorage.getItem('user') || '{}');
       console.log("Employee connected data :  ", employee);
       this.id=employee.id;}
  
       this.loadDemandeSupport();
    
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
        console.log("Demande Support : ",this.demandeSupport);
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
      console.log("Updated data after Satisfaction",data);
      this.message_succes="Merci pour votre retour, l'opération a été complétée avec succès. ";
       this.loadDemandeSupport();
    },
    error:(err)=>{
      console.log("Update Satisfaction has failed !! ===>  ",err);
      this.message_error="Une erreur est survenue lors de l'envoi de votre Avis. "

}})
}
  


}
