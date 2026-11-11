export interface Commune {
  id: string;
  name: string;
  popularQuartiers: string[];
}

export const COMMUNES_ABIDJAN: Commune[] = [
  {
    id: "cocody",
    name: "Cocody",
    popularQuartiers: ["Deux-Plateaux", "Riviera 2", "Riviera 3", "Riviera Palmeraie", "Angré", "Faya", "Riviera Golf"],
  },
  {
    id: "plateau",
    name: "Plateau",
    popularQuartiers: ["Centre des affaires", "Cité Administrative", "Gare Sud"],
  },
  {
    id: "marcory",
    name: "Marcory",
    popularQuartiers: ["Zone 4", "Biétry", "Anoumabo", "Marcory Résidentiel"],
  },
  {
    id: "treichville",
    name: "Treichville",
    popularQuartiers: ["Avenue 8", "Belleville", "Arras", "Zone Portuaire"],
  },
  {
    id: "koumassi",
    name: "Koumassi",
    popularQuartiers: ["Remblais", "Sopim", "Campement", "Zone Industrielle"],
  },
  {
    id: "yopougon",
    name: "Yopougon",
    popularQuartiers: ["Maroc", "Selmer", "Niangon", "Toits Rouges", "Siporex", "Sideci"],
  },
  {
    id: "adjame",
    name: "Adjamé",
    popularQuartiers: ["Marché Gouro", "Liberté", "220 Logements", "Bracodi"],
  },
  {
    id: "port-bouet",
    name: "Port-Bouët",
    popularQuartiers: ["Aéroport Félix-Houphouët", "Vridi", "Gonzagueville", "Derrière-Wharf"],
  },
  {
    id: "abobo",
    name: "Abobo",
    popularQuartiers: ["Gare", "Avocatier", "PK 18", "Samaké", "N'Dotré"],
  },
  {
    id: "attecoube",
    name: "Attécoubé",
    popularQuartiers: ["Santé", "Agban", "Locodjro", "Boribana"],
  },
  {
    id: "bingerville",
    name: "Bingerville",
    popularQuartiers: ["Centre-Ville", "Feba", "Botanique", "Akandjé"],
  },
];

