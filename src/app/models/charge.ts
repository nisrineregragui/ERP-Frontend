export interface TypeCharge {
    id: number;
    type: string;
  }
  
  export interface Charge {
    id?: number;
    montant: number;
    piecesJointe: string;
    typeCharge: TypeCharge;
  }
  