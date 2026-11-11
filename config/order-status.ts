export type OrderStatus =
  | "PENDING"
  | "ASSIGNED"
  | "PICKUP_IN_PROGRESS"
  | "PICKED_UP"
  | "DELIVERY_IN_PROGRESS"
  | "DELIVERED"
  | "CANCELLED";

export interface StatusMeta {
  label: string;
  description: string;
  color: string;
  step: number;
}

export const ORDER_STATUS_CONFIG: Record<OrderStatus, StatusMeta> = {
  PENDING: {
    label: "Recherche de livreur",
    description: "Votre commande est transmise aux livreurs disponibles à proximité",
    color: "bg-amber-100 text-amber-800 border-amber-300",
    step: 1,
  },
  ASSIGNED: {
    label: "Livreur assigné",
    description: "Un livreur a pris en charge votre mission",
    color: "bg-blue-100 text-blue-800 border-blue-300",
    step: 2,
  },
  PICKUP_IN_PROGRESS: {
    label: "En route vers l'enlèvement",
    description: "Le livreur se rend à l'adresse de récupération du produit",
    color: "bg-indigo-100 text-indigo-800 border-indigo-300",
    step: 3,
  },
  PICKED_UP: {
    label: "Colis récupéré",
    description: "Le produit a été récupéré avec succès",
    color: "bg-purple-100 text-purple-800 border-purple-300",
    step: 4,
  },
  DELIVERY_IN_PROGRESS: {
    label: "En route vers le destinataire",
    description: "Le livreur fait route vers le point de livraison",
    color: "bg-orange-100 text-orange-800 border-orange-300",
    step: 5,
  },
  DELIVERED: {
    label: "Livré",
    description: "Le colis a été remis contre le code de sécurité",
    color: "bg-emerald-100 text-emerald-800 border-emerald-300",
    step: 6,
  },
  CANCELLED: {
    label: "Annulée",
    description: "La livraison a été annulée",
    color: "bg-rose-100 text-rose-800 border-rose-300",
    step: 0,
  },
};

