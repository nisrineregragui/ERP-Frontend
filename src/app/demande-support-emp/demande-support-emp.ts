import { Component, Inject, OnInit, PLATFORM_ID } from '@angular/core';
import { init } from 'echarts';
import { DemandeSupport, DemandeSupportService, User } from '../services/demande-support-service';
import { NgxDatatableModule } from '@swimlane/ngx-datatable';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { MatIcon } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { DemandeSupportDialogComponent } from '../demande-support-dialog-component/demande-support-dialog-component';
import { MatDialog } from '@angular/material/dialog';
import { trigger, transition, style, animate } from '@angular/animations';



@Component({
  selector: 'app-demande-support-emp',
  imports: [NgxDatatableModule,CommonModule,MatIcon,FormsModule],
  templateUrl: './demande-support-emp.html',
  animations: [
    trigger('slideInOut', [
      transition(':enter', [
        style({ transform: 'translateX(100%)', opacity: 0 }),
        animate('300ms ease-out', style({ transform: 'translateX(0)', opacity: 1 })),
      ]),
      transition(':leave', [
        animate('300ms ease-in', style({ transform: 'translateX(100%)', opacity: 0 })),
      ]),
    ]),
  ],
  
  styleUrl: './demande-support-emp.css'
})
export class DemandeSupportEmpComponent implements OnInit {
  isBrowser = false;
  constructor(private demandeSupportService : DemandeSupportService, private dialog: MatDialog, @Inject(PLATFORM_ID) private platformId: Object){this.isBrowser = isPlatformBrowser(platformId);}
  ngOnInit(): void {
    console.log('ng oniit called')
    if (typeof window !== 'undefined') {
      const employee = JSON.parse(localStorage.getItem('user') || '{}');
      console.log("Employee connected data :  ", employee);
      this.id=employee.id;}
      
      this.loadDemandeSupport();
      //  this.filterDemandes();
      
    }
    
    /*variables*/
    demandeSupport:DemandeSupport[] | null=null; /*toutes les demandes de l'utilisateur*/
    id : number | null=null;
    message_succes :string ='';
    message_error :string ='';
    
    
    /* end of variables*/
    
    loadDemandeSupport(){
      console.log("Debug : loadDemandeSupport()")
      if(this.id){
        this.demandeSupportService.getDemandeSupportById(this.id).subscribe({
          next: (data) => {
            this.demandeSupport = data.sort((a, b) => {
              return new Date(b.dateDemande).getTime() - new Date(a.dateDemande).getTime();
            });
            this.filterDemandes();
            console.log("Demande Support : ",this.demandeSupport);
            // console.log("Filter : ",this.filterDemandes());
          },
          error:(err)=>{
            console.log("Erreur ", err);
            console.log("Erreur lors du subscribe");
          }
        })
      }
      
    }
    
    setFeedback(feedback :string,idDemande: number){
      console.log("Debug : setFeedback")
      if (!this.id) {
        console.warn('Aucun ID de demande spécifié');
        return;
      }
      this.demandeSupportService.setFeedBack(feedback,idDemande).subscribe({
        next:(data)=>{
          console.log("Updated data after feedback",data);
          this.showSuccess("Votre retour a été pris en compte avec succès, merci !  ");
          this.loadDemandeSupport();
          
        },
        error:(err)=>{
          console.log("Update feedback has failed !! ===>  ",err);
          this.showError("Une erreur est survenue lors de l'envoi de votre Feedback. ");
          
        }})
      }
      
      createDemande(demande : DemandeSupport){
        console.log("Debug : createDemande")
        this.demandeSupportService.createDemande(demande).subscribe({
          next:(data)=>{
            console.log("Demande created sucessfully : ",data );
            this.showSuccess(' Demande de support enregistrée, un technicien prendra en charge votre dossier sous peu.');
            this.loadDemandeSupport();
            
          },
          error:(err)=>{
            console.log("Demande Creation has failed : ===> ",err);
            this.showError('Demande de support a échoué.');
            
          }
        })
        
      }
      
      
      relancerDemande(idDemande : number){
        console.log("Debug : relancerDemande");
        const demande = this.demandeSupport?.find(d => d.id === idDemande);
        if (!demande) {
          this.showError("Demande introuvable ");
          return;
        }
        if (!demande.feedback || demande.feedback.trim() === '') {
          this.showError("Veuillez entrer un feedback avant de relancer la demande");
          return;
        }
        this.demandeSupportService.relancerDemande(idDemande).subscribe({
          next:(data)=>{
            console.log("relancerDemande : Success : ",data );
            this.showSuccess('Relance effectuée avec succès. Votre demande sera traitée par un technicien dans les plus brefs délais.');
            this.loadDemandeSupport();
            
          },
          error:(err)=>{
            console.log("relancerDemande : Fail : ===> ",err);
            this.showError('Votre demande de relance a échoué ! ');
            
          }
        })
        
      }
      setSatisfaction(satisfaction :number,idDemande: number){
        console.log("Debug : setsatisfaction")
        if (!this.id) {
          console.warn('Aucun ID de demande spécifié');
          return;
        }
        
        this.demandeSupportService.setSatisfaction(satisfaction,idDemande).subscribe({
          next:(data)=>{
            if (data.statut === 'Terminée' || data.statut === 'Relancée'){
              console.log("Updated data after Satisfaction",data);
              this.showSuccess("Merci pour votre retour, votre avis a bien été pris en compte");
              this.loadDemandeSupport();
              
            }
            else{
              console.log("statut demande pas encore terminée");
              this.showError("Votre demande n’est pas encore terminée, vous ne pouvez pas encore donner votre satisfaction. Merci de patienter");
              
            }
          },
          error:(err)=>{
            console.log("Update Satisfaction has failed !! ===>  ",err);
            this.showError("Une erreur est survenue lors de l'envoi de votre Avis. ");
            
          }})
        }
        
        
        feedbackInput: string = '';
        editingFeedbackIndex: number | null = null;
        
        editFeedback(currentFeedback: string, index: number) {
          
          console.log("Debug : editFeedback")
          this.feedbackInput = currentFeedback || '';
          this.editingFeedbackIndex = index;
        }
        
        saveFeedback(demandeId: number) {
          console.log("Debug : saveFeedback")
          if (!this.feedbackInput.trim()) {
            this.editingFeedbackIndex = null;
            return;
          }
          
          this.demandeSupportService.setFeedBack(this.feedbackInput, demandeId).subscribe({
            next: (updated) => {
              console.log('Feedback saved:', updated);
              this.showSuccess('Votre Feedback a été pris en compte avec succès, merci ! ');
              this.loadDemandeSupport(); 
              this.editingFeedbackIndex = null;
            },
            error: (err) => {
              console.log('Erreur en sauvegardant le feedback : ', err);
              this.showError('Échec de l\'enregistrement du feedback.');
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
          console.log("Debug : filterDemandes()")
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
        
        /*fct des notifs*/
        showError(message: string) {
          console.log("Debug : showError");
          console.trace();
          this.message_error = message;
          setTimeout(() => {
            this.message_error = '';
          }, 5000);
        }
        
        showSuccess(message: string) {
          console.log("Debug : showSuccess")
          this.message_succes = message;
          setTimeout(() => {
            this.message_succes = '';
          }, 5000);
        }
        
        
        clearError() {
          console.log("Debug : clearError")
          this.message_error = '';
        }
        
        clearSuccess() {
          console.log("Debug : clearSuccess")
          this.message_succes = '';
        }
        
        
        
        terminerDemande(idDemande: number): void {
          console.log("Debug : terminerDemande");
          this.demandeSupportService.terminerDemande(idDemande).subscribe({
            next: (data) => {
              console.log("Demande terminée avec succès", data);
              this.showSuccess("La demande a été terminée avec succès.");
              this.loadDemandeSupport(); 
            },
            error: (err) => {
              console.error("Erreur lors de la terminaison de la demande", err);
              this.showError("Une erreur est survenue lors de la terminaison de la demande.");
            }
          });
        }
        
        
      }
      