export const SITE_NAME = "Yankee Hub";
export const SITE_TAGLINE = "Where Every Pour Tells a Story";
export const SITE_DESCRIPTION =
  "Premium wines. Exclusive vibes. Unforgettable moments.";

export const CONTACT = {
  address: "31 3rd Ave, Festac Town, Lagos, Nigeria",
  phone: "+234 812 536 4298",
  hours: "Open daily from 9:00 AM",
  whatsapp: "https://wa.me/2348125364298",
  instagram: "https://instagram.com/yankeehub",
  facebook: "https://facebook.com/yankeehub",
  email: "hello@yankeehub.com",
} as const;

export const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Collection", href: "/collection" },
  { label: "About", href: "/about" },
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
] as const;
