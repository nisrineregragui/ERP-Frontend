export interface Role {
    id: number;
    typeRole: string;
  }
  
  export interface Poste {
    id: number;
    poste: string;
  }
  
  export interface User {
    id: number;
    nom: string;
    prénom: string;
    email: string;
    motDePass: string;
    dateDembauche: string;
    dateDeNaissance: string;
    firstLogIn: boolean;
    role: Role;
    poste: Poste;
    cin: string;
  }
  