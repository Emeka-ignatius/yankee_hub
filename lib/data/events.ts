export interface Event {
  id: string;
  title: string;
  date: string;
  time: string;
  description: string;
  type: string;
  capacity: number;
  price: string;
  image: string;
  featured?: boolean;
}

export const upcomingEvents: Event[] = [
  {
    id: "1",
    title: "Bordeaux Discovery Evening",
    date: "2026-05-15",
    time: "7:00 PM – 10:00 PM",
    description:
      "Journey through France's premier wine region. Taste six exceptional Bordeaux wines guided by our head sommelier, paired with artisanal cheeses and charcuterie.",
    type: "Wine Tasting",
    capacity: 30,
    price: "₦45,000",
    image:
      "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=600&h=400&fit=crop",
    featured: true,
  },
  {
    id: "2",
    title: "New World vs Old World",
    date: "2026-05-28",
    time: "6:30 PM – 9:30 PM",
    description:
      "A fascinating blind tasting comparing wines from traditional European regions with their New World counterparts. Discover which wines speak to your palate.",
    type: "Educational Seminar",
    capacity: 25,
    price: "₦35,000",
    image:
      "https://images.unsplash.com/photo-1528823872057-9c018a7a7553?w=600&h=400&fit=crop",
  },
  {
    id: "3",
    title: "Champagne & Canapés Soirée",
    date: "2026-06-10",
    time: "8:00 PM – 11:00 PM",
    description:
      "An elegant evening of premium champagnes paired with exquisite canapés. Perfect for celebrating life's special moments in sophisticated company.",
    type: "Member Gathering",
    capacity: 40,
    price: "₦55,000",
    image:
      "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop",
  },
  {
    id: "4",
    title: "Wine & Art Night",
    date: "2026-06-22",
    time: "7:00 PM – 10:00 PM",
    description:
      "Combine your love of wine with creativity. Enjoy premium wines while creating art with local artist guidance in our VIP lounge.",
    type: "Special Event",
    capacity: 20,
    price: "₦40,000",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&h=400&fit=crop",
  },
  {
    id: "5",
    title: "Italian Wine Masterclass",
    date: "2026-07-05",
    time: "6:00 PM – 9:00 PM",
    description:
      "Explore the diverse world of Italian wines — from bold Barolos to elegant Brunellos. Learn the history and craft behind Italy's finest vintages.",
    type: "Educational Seminar",
    capacity: 25,
    price: "₦38,000",
    image:
      "https://images.unsplash.com/photo-1506377247377-2a5b3b417ebb?w=600&h=400&fit=crop",
  },
  {
    id: "6",
    title: "Exclusive Members' Dinner",
    date: "2026-07-18",
    time: "7:30 PM – 11:00 PM",
    description:
      "An intimate five-course dinner with wine pairings selected by our sommelier team. Limited to 15 guests for an unforgettable culinary experience.",
    type: "Member Gathering",
    capacity: 15,
    price: "₦85,000",
    image:
      "https://images.unsplash.com/photo-1529543544282-ea57407bc2e3?w=600&h=400&fit=crop",
  },
];

export const pastEvents = [
  {
    id: "p1",
    title: "Spring Wine Festival 2026",
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=600&h=400&fit=crop",
  },
  {
    id: "p2",
    title: "Valentine's Wine & Dine",
    image:
      "https://images.unsplash.com/photo-1543007630-9710e4a00a20?w=600&h=400&fit=crop",
  },
  {
    id: "p3",
    title: "New Year's Eve Gala",
    image:
      "https://images.unsplash.com/photo-1516997121675-4c2d1684aa3e?w=600&h=400&fit=crop",
  },
  {
    id: "p4",
    title: "Sommelier Workshop Series",
    image:
      "https://images.unsplash.com/photo-1504279577054-acfeccf8fc52?w=600&h=400&fit=crop",
  },
];
