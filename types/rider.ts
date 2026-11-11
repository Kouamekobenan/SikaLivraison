export interface Rider {
  id: string;
  name: string;
  phone: string;
  vehicleType: "MOTO" | "VOITURE" | "VELO";
  plateNumber?: string;
  rating: number;
  completedDeliveries: number;
  isOnline: boolean;
  currentLat?: number;
  currentLng?: number;
}

