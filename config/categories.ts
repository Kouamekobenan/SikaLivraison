export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  image: string;
  badge?: string;
  basePrice: number;
  highlight?: string;
  isActive?: boolean;
  sortOrder?: number;
}

export const CATEGORIES: Category[] = [
  {
    id: "colis",
    slug: "colis",
    name: "Livraison de colis licite",
    description: "Vêtements, marchandises, paquets déclarés et vérifiés en toute sécurité",
    icon: "PackageCheck",
    image: "/images/course.jpg",
    badge: "100% Licite",
    basePrice: 1000,
    highlight: "Emballage & vérification conforme",
  },
  {
    id: "repas",
    slug: "repas",
    name: "Livraison de nourriture",
    description: "Plats chauds, maquis, restaurants de Daloa, jus frais et goûters",
    icon: "UtensilsCrossed",
    image: "/images/eating.jpg",
    badge: "Chaud & Rapide",
    basePrice: 1000,
    highlight: "Sac isotherme adapté",
  },
  {
    id: "pharmacie",
    slug: "pharmacie",
    name: "Courses à la pharmacie",
    description: "Médicaments d'urgence, ordonnances médicales et produits de santé",
    icon: "HeartPulse",
    image: "/images/phamarcie.jpg",
    badge: "Prioritaire",
    basePrice: 1000,
    highlight: "Urgence médicale prioritaire",
  },
  {
    id: "courses",
    slug: "courses",
    name: "Courses au supermarché",
    description: "Achats au grand marché de Daloa, supermarchés, provisions et épicerie",
    icon: "ShoppingCart",
    image: "/images/shopping.jpg",
    badge: "Sur mesure",
    basePrice: 1200,
    highlight: "Ticket de caisse fourni",
  },
  {
    id: "gares",
    slug: "gares",
    name: "Retraits de colis dans les gares",
    description: "Récupération express de colis dans les gares routières (UTB, SBTA, CTE, etc.)",
    icon: "Bus",
    image: "/images/car.jpg",
    badge: "Spécial Gares",
    basePrice: 1500,
    highlight: "Gestion bordereau & code de retrait",
  },
  {
    id: "documents",
    slug: "documents",
    name: "Courses pour les papiers administratifs",
    description: "Dépôt et retrait de dossiers, mairie, sous-préfecture, banques et légalisations",
    icon: "FileCheck",
    image: "/images/papier.jpg",
    badge: "Confidentiel",
    basePrice: 1500,
    highlight: "Discrétion & remise en main propre",
  },
];

export function mergeCategoriesWithLocalAssets(apiCategories: any[]): Category[] {
  if (!Array.isArray(apiCategories) || apiCategories.length === 0) {
    return CATEGORIES;
  }

  return apiCategories
    .map((c: any) => {
      const localMatch = CATEGORIES.find((lc) => lc.slug === c.slug);
      return {
        id: c.id || c.slug,
        slug: c.slug,
        name: c.name || localMatch?.name || c.slug,
        description: c.description || localMatch?.description || "",
        icon: c.icon || localMatch?.icon || "PackageCheck",
        image: localMatch?.image || "/images/course.jpg",
        badge: c.badge ?? localMatch?.badge,
        highlight: c.highlight ?? localMatch?.highlight,
        basePrice: Number(c.basePrice ?? localMatch?.basePrice ?? 1000),
        isActive: c.isActive !== false,
        sortOrder: c.sortOrder,
      };
    })
    .filter((c) => c.isActive !== false);
}
