export interface Coordinates {
  lat: number;
  lon: number;
}

export interface WorkingHours {
  monday?: string;
  tuesday?: string;
  wednesday?: string;
  thursday?: string;
  friday?: string;
  saturday?: string;
  sunday?: string;
}

export interface BankBranch {
  id?: string;
  name: string;
  address: string;
  city: string;
  workingHours: WorkingHours;
  coordinates: Coordinates;
  createdAt?: Date;
  updatedAt?: Date;
}
