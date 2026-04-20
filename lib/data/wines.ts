export interface Wine {
  id: string;
  name: string;
  producer: string;
  region: string;
  country: string;
  type: "Red" | "White" | "Rosé" | "Sparkling";
  price: number;
  currency: string;
  year: number;
  description: string;
  tastingNotes: string;
  image: string;
  occasion: string[];
  featured?: boolean;
}

export const wines: Wine[] = [
  {
    id: "1",
    name: "Château Margaux 2018",
    producer: "Château Margaux",
    region: "Bordeaux",
    country: "France",
    type: "Red",
    price: 185000,
    currency: "₦",
    year: 2018,
    description:
      "A bold, full-bodied Cabernet Sauvignon blend with notes of dark cherry and French oak. Perfect for special celebrations or quiet evenings with friends.",
    tastingNotes: "Dark cherry, blackcurrant, French oak, vanilla, leather",
    image:
      "https://images.unsplash.com/photo-1586370434639-0fe43b2d32e6?w=600&h=800&fit=crop",
    occasion: ["Celebrations", "Business Entertaining"],
    featured: true,
  },
  {
    id: "2",
    name: "Opus One 2019",
    producer: "Opus One Winery",
    region: "Napa Valley",
    country: "United States",
    type: "Red",
    price: 250000,
    currency: "₦",
    year: 2019,
    description:
      "An exquisite Napa Valley Cabernet Sauvignon that showcases the elegance and power of California's premier wine region.",
    tastingNotes: "Blackberry, cassis, dark chocolate, espresso, cedar",
    image:
      "https://images.unsplash.com/photo-1553361371-9b22f78e8b1d?w=600&h=800&fit=crop",
    occasion: ["Celebrations", "Intimate Dinners"],
    featured: true,
  },
  {
    id: "3",
    name: "Dom Pérignon 2012",
    producer: "Moët & Chandon",
    region: "Champagne",
    country: "France",
    type: "Sparkling",
    price: 320000,
    currency: "₦",
    year: 2012,
    description:
      "The iconic prestige cuvée champagne, showcasing remarkable complexity and depth with a luminous, golden character.",
    tastingNotes: "White flowers, citrus, almond, brioche, mineral",
    image:
      "https://images.unsplash.com/photo-1594372365401-3b5ff14eaaed?w=600&h=800&fit=crop",
    occasion: ["Celebrations", "Romantic Evenings"],
  },
  {
    id: "4",
    name: "Sassicaia 2018",
    producer: "Tenuta San Guido",
    region: "Tuscany",
    country: "Italy",
    type: "Red",
    price: 195000,
    currency: "₦",
    year: 2018,
    description:
      "One of Italy's most celebrated Super Tuscans, blending Cabernet Sauvignon with remarkable balance and finesse.",
    tastingNotes: "Blackcurrant, Mediterranean herbs, graphite, tobacco",
    image:
      "https://images.unsplash.com/photo-1566995541428-f4e9e9e9e4f4?w=600&h=800&fit=crop",
    occasion: ["Business Entertaining", "Collecting"],
  },
  {
    id: "5",
    name: "Cloudy Bay Sauvignon Blanc 2023",
    producer: "Cloudy Bay",
    region: "Marlborough",
    country: "New Zealand",
    type: "White",
    price: 45000,
    currency: "₦",
    year: 2023,
    description:
      "A vibrant and expressive Sauvignon Blanc with intense citrus and tropical fruit notes, crisp acidity, and a long finish.",
    tastingNotes: "Grapefruit, passion fruit, lime zest, fresh herbs",
    image:
      "https://images.unsplash.com/photo-1474722883778-792e7990302f?w=600&h=800&fit=crop",
    occasion: ["Casual Gatherings", "Seafood Pairing"],
  },
  {
    id: "6",
    name: "Whispering Angel Rosé 2023",
    producer: "Château d'Esclans",
    region: "Provence",
    country: "France",
    type: "Rosé",
    price: 38000,
    currency: "₦",
    year: 2023,
    description:
      "A refined Provence rosé with delicate pale pink color, offering elegance and freshness in every sip.",
    tastingNotes: "Strawberry, peach, white flowers, mineral, citrus",
    image:
      "https://images.unsplash.com/photo-1558001373-7b93ee48ffa0?w=600&h=800&fit=crop",
    occasion: ["Casual Gatherings", "Romantic Evenings"],
  },
  {
    id: "7",
    name: "Penfolds Grange 2017",
    producer: "Penfolds",
    region: "South Australia",
    country: "Australia",
    type: "Red",
    price: 420000,
    currency: "₦",
    year: 2017,
    description:
      "Australia's most celebrated wine — a multi-vineyard Shiraz of immense depth, complexity, and longevity.",
    tastingNotes: "Plum, dark chocolate, clove, vanilla, smoky oak",
    image:
      "https://images.unsplash.com/photo-1560148218-1a83060f7b32?w=600&h=800&fit=crop",
    occasion: ["Collecting", "Celebrations"],
  },
  {
    id: "8",
    name: "Veuve Clicquot Yellow Label",
    producer: "Veuve Clicquot",
    region: "Champagne",
    country: "France",
    type: "Sparkling",
    price: 65000,
    currency: "₦",
    year: 2020,
    description:
      "A signature champagne with a perfect balance of power and finesse, fruit and structure.",
    tastingNotes: "Yellow apple, brioche, vanilla, fresh peach",
    image:
      "https://images.unsplash.com/photo-1547595628-c61a29f496f0?w=600&h=800&fit=crop",
    occasion: ["Celebrations", "Business Entertaining"],
  },
];

export const wineRegions = [
  "All Regions",
  "Bordeaux",
  "Napa Valley",
  "Champagne",
  "Tuscany",
  "Marlborough",
  "Provence",
  "South Australia",
] as const;

export const wineTypes = ["All Types", "Red", "White", "Rosé", "Sparkling"] as const;

export const wineOccasions = [
  "All Occasions",
  "Celebrations",
  "Business Entertaining",
  "Intimate Dinners",
  "Romantic Evenings",
  "Casual Gatherings",
  "Collecting",
  "Seafood Pairing",
] as const;
