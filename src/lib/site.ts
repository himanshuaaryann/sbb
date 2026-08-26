export const SITE_URL = "https://saibanquets.example.com";

export const BRAND = {
  name: "Sai Banquets",
  tagline: "Couple's First Choice Marriage Lawn",
  supporting: "Luxury Wedding • Celebrations • Events • Catering • Hospitality",
  years: "13+",
};

export const ADDRESS = {
  line: "Metro Pillar No. 77, Near Nangli Metro Station, Nangli Sakrawati, Najafgarh, New Delhi – 110043",
  short: "Nangli Sakrawati, Najafgarh, New Delhi",
  mapsEmbedSrc:
    "https://www.google.com/maps?q=" +
    encodeURIComponent(
      "Sai Garden Banquet, Metro Pillar No. 77, Near Nangli Metro Station, Nangli Sakrawati, Najafgarh, New Delhi 110043"
    ) +
    "&output=embed",
  mapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=" +
    encodeURIComponent(
      "Sai Garden Banquet, Metro Pillar No. 77, Near Nangli Metro Station, Nangli Sakrawati, Najafgarh, New Delhi 110043"
    ),
};

export const CONTACT = {
  businessPartner: {
    name: "Karan Singh",
    title: "Business Partner",
    phone: "9910246459",
    email: "karansingh59@hotmail.com",
  },
  additionalPhones: ["9250101777", "9811383618", "9811131084"],
  manager: {
    name: "Shri Bhagwan Gupta",
    title: "Sai Garden Manager",
    phone: "9319199345",
  },
  booking: {
    title: "Office (For Booking)",
    phone: "9319199346",
  },
  facebook: "https://facebook.com/GardenSai",
};

export const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/sai-garden", label: "Sai Garden" },
  { href: "/sai-kripa", label: "Sai Kripa" },
  { href: "/catering", label: "Catering" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/amenities", label: "Amenities" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

export const FOOTER_LINKS = [
  { href: "/", label: "Home" },
  { href: "/sai-garden", label: "Sai Garden" },
  { href: "/sai-kripa", label: "Sai Kripa" },
  { href: "/catering", label: "Catering" },
  { href: "/events", label: "Events" },
  { href: "/gallery", label: "Gallery" },
  { href: "/amenities", label: "Amenities" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function telHref(phone: string) {
  return `tel:+91${phone}`;
}

export function mailHref(email: string) {
  return `mailto:${email}`;
}

export const CATERING_PACKAGES = [
  {
    tier: "Silver",
    price: "₹1,000",
    note: "per plate",
  },
  {
    tier: "Gold",
    price: "₹1,200",
    note: "per plate",
  },
  {
    tier: "Diamond",
    price: "₹1,400",
    note: "per plate",
  },
  {
    tier: "Platinum",
    price: "₹1,600",
    note: "per plate",
  },
];

export const EVENT_CATEGORIES = [
  {
    slug: "weddings",
    title: "Weddings",
    description: "Grand wedding celebrations and receptions.",
    long: "From the baraat to the pheras and the reception that follows, Sai Banquets provides a graceful setting for every ritual of your wedding celebration.",
    venue: "Best suited to Sai Garden for large weddings, or Sai Kripa for intimate ceremonies.",
  },
  {
    slug: "engagements",
    title: "Engagements",
    description: "Elegant engagement ceremonies and ring ceremonies.",
    long: "Celebrate the beginning of your journey together with a beautifully arranged ring ceremony, surrounded by family and close friends.",
    venue: "Ideal for Sai Kripa, with Sai Garden available for larger guest lists.",
  },
  {
    slug: "birthdays",
    title: "Birthdays",
    description: "Private and family celebrations.",
    long: "Mark another year of life with a celebration that feels personal, joyful and beautifully hosted.",
    venue: "Perfectly suited to the intimate scale of Sai Kripa.",
  },
  {
    slug: "retirements",
    title: "Retirements",
    description: "Memorable retirement celebrations.",
    long: "Honour a lifetime of hard work and achievement with a warm gathering of colleagues, friends and family.",
    venue: "A comfortable fit for Sai Kripa's versatile hospitality.",
  },
  {
    slug: "commercial-events",
    title: "Commercial Events",
    description: "Corporate and commercial gatherings.",
    long: "From product launches to corporate get-togethers, host your commercial event in a space designed for flexibility and comfort.",
    venue: "Available at both Sai Garden and Sai Kripa, depending on scale.",
  },
  {
    slug: "social-celebrations",
    title: "Social Celebrations",
    description: "Special occasions and family functions.",
    long: "Anniversaries, family reunions and other special occasions deserve a setting as warm as the memories being made.",
    venue: "Flexible arrangements available at Sai Garden and Sai Kripa.",
  },
];

export const WHY_CARDS = [
  { title: "Elegant Wedding Spaces", desc: "Thoughtfully arranged interiors and lawns designed for celebration." },
  { title: "Spacious Parking", desc: "Generous on-site parking so your guests arrive with ease." },
  { title: "Bridal & Groom Rooms", desc: "Air-conditioned rooms for the bride and groom to prepare in comfort." },
  { title: "Catering Services", desc: "In-house catering options, with flexibility for your own arrangements." },
  { title: "Flexible Event Options", desc: "From 100 to 2,500 guests across two distinct venues." },
  { title: "Professional Hospitality", desc: "A dedicated team focused on making your day effortless." },
  { title: "Multiple Event Formats", desc: "Weddings, engagements, birthdays and commercial events, all hosted with care." },
  { title: "Convenient Location", desc: "Easily accessible near Nangli Metro Station, Najafgarh." },
];
