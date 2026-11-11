export interface LocationPoint {
  address: string;
  commune: string;
  quartier?: string;
  landmark?: string; // Repère visuel (ex: "Face à la pharmacie", "Carrefour Duncan")
  contactName: string;
  contactPhone: string;
  instructions?: string;
  lat?: number;
  lng?: number;
}

