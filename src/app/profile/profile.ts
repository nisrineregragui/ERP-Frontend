import { Component, OnInit } from '@angular/core';
import { AuthentificationService, UserInterface } from '../services/authentification';
import { Router } from '@angular/router';
import { DatePipe } from '@angular/common';


@Component({
  selector: 'app-profile',
  imports: [DatePipe],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class ProfileComponent implements OnInit{
  constructor( private authentificationService : AuthentificationService, private router:Router){}
  ngOnInit(): void {
    this.loadProfileData();
      
  }
  /* variables*/
  user!: UserInterface;
  loading=false;
  prenom :String | undefined;
  loadProfileData(){
    this.loading=true;
    this.authentificationService.getProfileUser().subscribe({
      next:(user)=>{
        this.user=user;
        console.log(user?.prénom);
        this.prenom=user.prénom;
        console.log(user.poste?.poste);
        console.log("Current User data charged successfully : ",user);
    
      },
      error:(err) => {
        this.loading =false;
        console.log("Erreur lors du chargement de Current User data");
          
      },
    })
  
  }

  //to redirect to change pwd page
  Redirect(){
    this.router.navigate(['/changepsw']);
  }


}
