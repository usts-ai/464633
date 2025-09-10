export interface Wine {
  id: number;
  name: string;
  year: number;
  region: string;
  type: 'Rouge' | 'Blanc' | 'Rosé' | 'Champagne';
  price: number;
  rating: number;
  description: string;
  image: string;
  stock: number;
  isPromoted: boolean;
  discountPercent?: number;
}

export const featuredWines: Wine[] = [
  {
    id: 1,
    name: "Château Margaux",
    year: 2015,
    region: "Bordeaux",
    type: "Rouge",
    price: 899,
    rating: 4.9,
    description: "Un grand cru exceptionnel avec des notes de cassis, de violette et une structure tannique élégante.",
    image: "https://images.pexels.com/photos/2912108/pexels-photo-2912108.jpeg",
    stock: 15,
    isPromoted: true,
    discountPercent: 10
  },
  {
    id: 2,
    name: "Domaine de la Romanée-Conti",
    year: 2018,
    region: "Bourgogne",
    type: "Rouge",
    price: 1299,
    rating: 5.0,
    description: "Un vin d'exception aux arômes complexes de fruits rouges, d'épices et de notes terreuses.",
    image: "https://images.pexels.com/photos/4109850/pexels-photo-4109850.jpeg",
    stock: 5,
    isPromoted: true
  },
  {
    id: 3,
    name: "Château d'Yquem",
    year: 2016,
    region: "Sauternes",
    type: "Blanc",
    price: 499,
    rating: 4.8,
    description: "Un sauternes d'exception aux arômes de miel, d'abricot et de fleurs blanches.",
    image: "https://images.pexels.com/photos/1407846/pexels-photo-1407846.jpeg",
    stock: 20,
    isPromoted: false
  },
  {
    id: 4,
    name: "Dom Pérignon",
    year: 2010,
    region: "Champagne",
    type: "Champagne",
    price: 299,
    rating: 4.7,
    description: "Un champagne prestigieux aux bulles fines et aux notes de fruits blancs et de brioche.",
    image: "https://images.pexels.com/photos/4109897/pexels-photo-4109897.jpeg",
    stock: 25,
    isPromoted: true,
    discountPercent: 5
  },
  {
    id: 5,
    name: "Château Pétrus",
    year: 2017,
    region: "Pomerol",
    type: "Rouge",
    price: 2499,
    rating: 4.9,
    description: "Un vin d'exception à la robe profonde et aux arômes de fruits noirs, de truffe et de violette.",
    image: "https://images.pexels.com/photos/1479706/pexels-photo-1479706.jpeg",
    stock: 3,
    isPromoted: false
  },
  {
    id: 6,
    name: "Château Mouton Rothschild",
    year: 2016,
    region: "Bordeaux",
    type: "Rouge",
    price: 799,
    rating: 4.8,
    description: "Un premier cru classé aux arômes de cassis, de cèdre et de tabac avec une finale persistante.",
    image: "https://images.pexels.com/photos/2702805/pexels-photo-2702805.jpeg",
    stock: 12,
    isPromoted: true,
    discountPercent: 8
  }
];

export const allWines: Wine[] = [
  ...featuredWines,
  {
    id: 7,
    name: "Sassicaia",
    year: 2019,
    region: "Toscane",
    type: "Rouge",
    price: 349,
    rating: 4.7,
    description: "Un super toscan aux arômes de cerises noires, d'herbes méditerranéennes et d'épices.",
    image: "https://images.pexels.com/photos/2702805/pexels-photo-2702805.jpeg",
    stock: 18,
    isPromoted: false
  },
  {
    id: 8,
    name: "Chablis Grand Cru",
    year: 2020,
    region: "Bourgogne",
    type: "Blanc",
    price: 129,
    rating: 4.5,
    description: "Un grand cru de Chablis aux notes minérales, d'agrumes et de fleurs blanches.",
    image: "https://images.pexels.com/photos/3171576/pexels-photo-3171576.jpeg",
    stock: 30,
    isPromoted: false
  },
  {
    id: 9,
    name: "Côte-Rôtie",
    year: 2018,
    region: "Rhône",
    type: "Rouge",
    price: 159,
    rating: 4.6,
    description: "Un vin élégant aux arômes de mûre, d'olive noire et de violette.",
    image: "https://images.pexels.com/photos/2112723/pexels-photo-2112723.jpeg",
    stock: 22,
    isPromoted: true,
    discountPercent: 12
  },
  {
    id: 10,
    name: "Château Lafite Rothschild",
    year: 2014,
    region: "Bordeaux",
    type: "Rouge",
    price: 899,
    rating: 4.8,
    description: "Un premier cru classé aux arômes de cassis, de cèdre et de tabac avec une structure tannique parfaite.",
    image: "https://images.pexels.com/photos/3407892/pexels-photo-3407892.jpeg",
    stock: 8,
    isPromoted: false
  }
];

export const wineRegions = [
  { name: 'Bordeaux', count: 85 },
  { name: 'Bourgogne', count: 72 },
  { name: 'Champagne', count: 43 },
  { name: 'Alsace', count: 38 },
  { name: 'Rhône', count: 67 },
  { name: 'Loire', count: 55 },
  { name: 'Languedoc', count: 62 },
  { name: 'Provence', count: 47 },
  { name: 'Corse', count: 15 },
  { name: 'Toscane', count: 43 },
  { name: 'Piémont', count: 38 },
  { name: 'Rioja', count: 29 },
  { name: 'Porto', count: 21 },
  { name: 'Mosel', count: 17 }
];

export const salesData = [
  { month: 'Jan', ventes: 120000 },
  { month: 'Fév', ventes: 140000 },
  { month: 'Mar', ventes: 160000 },
  { month: 'Avr', ventes: 180000 },
  { month: 'Mai', ventes: 200000 },
  { month: 'Juin', ventes: 220000 },
  { month: 'Juil', ventes: 240000 },
  { month: 'Août', ventes: 250000 },
  { month: 'Sept', ventes: 230000 },
  { month: 'Oct', ventes: 210000 },
  { month: 'Nov', ventes: 190000 },
  { month: 'Déc', ventes: 230000 }
];

export const visitorData = [
  { month: 'Jan', visiteurs: 12000 },
  { month: 'Fév', visiteurs: 14000 },
  { month: 'Mar', visiteurs: 16000 },
  { month: 'Avr', visiteurs: 18000 },
  { month: 'Mai', visiteurs: 20000 },
  { month: 'Juin', visiteurs: 22000 },
  { month: 'Juil', visiteurs: 24000 },
  { month: 'Août', visiteurs: 25000 },
  { month: 'Sept', visiteurs: 23000 },
  { month: 'Oct', visiteurs: 21000 },
  { month: 'Nov', visiteurs: 19000 },
  { month: 'Déc', visiteurs: 23000 }
];

export const testimonials = [
  {
    id: 1,
    name: "Sophie Dubois",
    role: "Sommelière",
    comment: "Cette marketplace a transformé ma façon d'acheter du vin. La sélection est exceptionnelle et le service client est incomparable.",
    avatar: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg",
    rating: 5
  },
  {
    id: 2,
    name: "Pierre Martin",
    role: "Collectionneur",
    comment: "Je trouve toujours des bouteilles rares et précieuses. La livraison est soigneuse et les conseils personnalisés sont toujours pertinents.",
    avatar: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg",
    rating: 5
  },
  {
    id: 3,
    name: "Marie Lefevre",
    role: "Restauratrice",
    comment: "L'approvisionnement de mon restaurant est devenu un jeu d'enfant grâce à cette plateforme. Les délais sont respectés et la qualité est toujours au rendez-vous.",
    avatar: "https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg",
    rating: 4
  }
];
