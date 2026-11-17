export interface Commune {
  id: string;
  name: string;
  popularQuartiers: string[];
}

export const ZONES_DALOA: Commune[] = [
  {
    id: "centre-marche",
    name: "Centre-Ville & Grand Marché",
    popularQuartiers: [
      "Grand Marché de Daloa",
      "Marché Gouro de Daloa",
      "Quartier Commerce",
      "Préfecture / Mairie",
      "Commissariat 1er Arrondissement",
    ],
  },
  {
    id: "gares",
    name: "Hub Gares Routières",
    popularQuartiers: [
      "Gare UTB Daloa",
      "Gare SBTA Daloa",
      "Gare CTE Daloa",
      "Gare CKS",
      "Gare Express & Taxis Brousse",
    ],
  },
  {
    id: "tazibouo",
    name: "Tazibouo & Université",
    popularQuartiers: [
      "Tazibouo 1",
      "Tazibouo 2",
      "Université Jean Lorougnon Guédé (UJLoG)",
      "Cité Universitaire",
      "Carrefour Tazibouo",
    ],
  },
  {
    id: "kennedy",
    name: "Kennedy",
    popularQuartiers: [
      "Kennedy 1",
      "Kennedy 2",
      "Carrefour Pharmacie Kennedy",
      "Collège Moderne",
      "Terrain Kennedy",
    ],
  },
  {
    id: "lobia",
    name: "Lobia",
    popularQuartiers: [
      "Lobia 1",
      "Lobia 2",
      "Lobia Château",
      "Carrefour Lobia",
      "Marché de Lobia",
    ],
  },
  {
    id: "marais-soleil",
    name: "Marais & Soleil",
    popularQuartiers: [
      "Quartier Marais",
      "Quartier Soleil",
      "Soleil 1",
      "Soleil 2",
    ],
  },
  {
    id: "sapia",
    name: "Sapia",
    popularQuartiers: [
      "Sapia Village",
      "Sapia Résidentiel",
      "Route de Vavoua",
      "Carrefour Sapia",
    ],
  },
  {
    id: "eveche",
    name: "Evêché & Résidentiel",
    popularQuartiers: [
      "Quartier Evêché",
      "Cathédrale Christ-Roi",
      "Zone Résidentielle",
      "CHR de Daloa",
    ],
  },
  {
    id: "abattoir-garage",
    name: "Abattoir & Garage École",
    popularQuartiers: [
      "Zone de l'Abattoir",
      "Garage École",
      "Route d'Issia",
      "Carrefour Abattoir",
    ],
  },
  {
    id: "environs-daloa",
    name: "Environs de Daloa",
    popularQuartiers: [
      "Axe Daloa - Zaibo",
      "Axe Daloa - Bédiala",
      "Axe Daloa - Gonaté",
      "Périphérie Sud & Ouest",
    ],
  },
];

// Alias for backwards-compatibility
export const COMMUNES_ABIDJAN = ZONES_DALOA;
