export interface Ad {
  id?: number;
  title: string;
  description?: string;
  price: number;
  bathrooms: number;
  levels: number;
  propertyType: string;

  areaId: string;
  areaName: string;
  areaSecondary?: string;

  createdAt?: string;
}

export interface Area {
  id: string;
  name: string;
  secondary?: string;
}
