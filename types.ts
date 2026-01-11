
export type Language = 'bn' | 'en';

export enum AppTab {
  CALCULATOR = 'CALCULATOR',
  PERCENTAGE = 'PERCENTAGE',
  LAND = 'LAND',
  NOTEPAD = 'NOTEPAD',
  ABOUT = 'ABOUT'
}

export interface LandCalculationResult {
  sqFt: number;
  decimal: number;
  katha: number;
}

export interface Note {
  content: string;
  updatedAt: number;
}
