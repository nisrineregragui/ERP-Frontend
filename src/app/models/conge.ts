import { User } from './user';

export interface Conge {
  id: number;
  dateD: string;
  dateF: string;
  raisonE: string;
  raisonRH: string;
  status: string;
  dureeT: number;
  dureeConsome: number;
  user: User;
  nomUtilisateur?: string; 
}
