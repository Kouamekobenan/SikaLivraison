export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  badge?: string;
  basePrice: number;
}

export const CATEGORIES: Category[] = [
  {
    id: "colis",
    slug: "colis",
    name: "Colis & Paquets",
    description: "Vêtements, articles, matériel, vente en ligne",
    icon: "Package",
    basePrice: 1200,
  },
  {
    id: "repas",
    slug: "repas",
    name: "Repas & Nourriture",
    description: "Plats chauds, restaurants, maquis, goûters",
    icon: "Utensils",
    basePrice: 1000,
  },
  {
    id: "courses",
    slug: "courses",
    name: "Courses & Supermarché",
    description: "Achats au marché, supermarché, épicerie",
    icon: "ShoppingBag",
    basePrice: 1500,
  },
  {
    id: "pharmacie",
    slug: "pharmacie",
    name: "Pharmacie & Santé",
    description: "Médicaments d'urgence, produits de soin",
    icon: "Cross",
    badge: "Urgent",
    basePrice: 1200,
  },
  {
    id: "documents",
    slug: "documents",
    name: "Plis & Documents",
    description: "Dossiers confidentiels, contrats, papiers urgents",
    icon: "FileText",
    basePrice: 1000,
  },
];

