export interface Vehicle {
  id: number;
  make: string;
  model: string;
  year: number;
  colour: string | null;
  location_id: number;
  location_description: string | null;
}
