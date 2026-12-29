// Central place for business details. Update the values marked TODO and
// every page (contact, footer, checkout, policies) updates with them.

export const site = {
  name: "Stiche Royale",
  location: "Kano, Nigeria",
  tagline: "Refined fashion for those who value timeless elegance.",

  // TODO: replace with your real contact details
  email: "hello@sticheroyale.com",
  phone: "+234 810 695 3261",
  whatsapp: "2348106953261", // international format, digits only
  address: "Kano, Kano State, Nigeria",
  hours: "Mon - Sat, 9:00am - 6:00pm",
  instagramHandle: "@sticheroyale", // TODO: your real Instagram handle

  // Date of your next product drop, e.g. "2027-02-01T10:00:00+01:00".
  // While this is null the homepage shows no countdown. Only set it to a real date.
  nextDrop: null as string | null,

  // Shipping & policy defaults. Change to match how you actually operate.
  freeShippingThreshold: 250000,
  deliveryFeeKano: 3000,
  deliveryFeeElsewhere: 6500,
  returnWindowDays: 7,
} as const;

export const whatsappLink = (message?: string) =>
  `https://wa.me/${site.whatsapp}${message ? `?text=${encodeURIComponent(message)}` : ""}`;

export const NIGERIAN_STATES = [
  "Abia", "Adamawa", "Akwa Ibom", "Anambra", "Bauchi", "Bayelsa", "Benue", "Borno",
  "Cross River", "Delta", "Ebonyi", "Edo", "Ekiti", "Enugu", "FCT - Abuja", "Gombe",
  "Imo", "Jigawa", "Kaduna", "Kano", "Katsina", "Kebbi", "Kogi", "Kwara", "Lagos",
  "Nasarawa", "Niger", "Ogun", "Ondo", "Osun", "Oyo", "Plateau", "Rivers", "Sokoto",
  "Taraba", "Yobe", "Zamfara",
] as const;

export const SOCIALS = {
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  x: "https://x.com",
  tiktok: "https://tiktok.com",
  pinterest: "https://pinterest.com",
} as const;
