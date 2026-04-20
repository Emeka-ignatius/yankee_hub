export interface TeamMember {
  id: string;
  name: string;
  role: string;
  specialty: string;
  bio: string;
  image: string;
}

export const team: TeamMember[] = [
  {
    id: "1",
    name: "Adebayo Okonkwo",
    role: "Founder & Head Sommelier",
    specialty: "French & Italian Wines",
    bio: "With over 15 years of experience in wine curation, Adebayo founded Yankee Hub to bring world-class wines and an unparalleled lounge experience to Lagos. His passion for French and Italian vintages drives the meticulous selection process behind every bottle on our shelves.",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: "2",
    name: "Chidinma Eze",
    role: "Wine Director",
    specialty: "New World Wines & Pairings",
    bio: "Chidinma brings expertise in New World wines from California, Australia, and South America. Her innovative pairing recommendations have elevated the dining and tasting experiences at Yankee Hub, making her an invaluable guide for our discerning members.",
    image:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face",
  },
  {
    id: "3",
    name: "Emeka Nwachukwu",
    role: "Lounge Experience Manager",
    specialty: "Hospitality & Events",
    bio: "Emeka ensures every visit to Yankee Hub's VIP lounge is memorable. His background in luxury hospitality, combined with a keen eye for detail, transforms ordinary evenings into extraordinary experiences.",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
  },
];

export const values = [
  {
    title: "Quality",
    description:
      "Every bottle is sourced with uncompromising standards, ensuring only the finest wines reach our collection.",
    icon: "gem",
  },
  {
    title: "Expertise",
    description:
      "Our team of certified sommeliers brings decades of combined experience to guide your wine journey.",
    icon: "award",
  },
  {
    title: "Community",
    description:
      "We foster a vibrant community of wine enthusiasts who share a passion for quality and connection.",
    icon: "users",
  },
  {
    title: "Exclusivity",
    description:
      "Access rare and limited-edition wines in an atmosphere designed for those who seek refinement.",
    icon: "crown",
  },
  {
    title: "Authenticity",
    description:
      "We are genuine in our passion for wine and hospitality, creating experiences that feel personal and sincere.",
    icon: "heart",
  },
];
