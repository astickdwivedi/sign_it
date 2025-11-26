export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface PetitionStats {
  signatures: number;
  goal: number;
}

export enum Section {
  HOME = 'home',
  HISTORY = 'history',
  PETITION = 'petition',
  GUIDE = 'guide',
}