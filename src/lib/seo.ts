export const siteConfig = {
  name: "Jiboma Realtors",
  tagline: "Premium Real Estate in Nairobi & Mombasa",
  url: "https://jibomarealtors.co.ke",
  description:
    "Jiboma Realtors is a premier Kenyan real estate agency specializing in luxury property sales, rentals, and valuations across Nairobi and Mombasa.",
  defaultOgImage: "/og-default.jpg",
  social: {
    facebook: "https://facebook.com/jibomarealtors",
    twitter: "https://twitter.com/jibomarealtors",
    instagram: "https://instagram.com/jibomarealtors",
    whatsapp: "https://wa.me/254XXXXXXXXX",
  },
  email: "info@jibomarealtors.co.ke",
  phone: "+254 XXX XXX XXX",
  offices: [
    {
      city: "Nairobi",
      address: "Westlands Business Park, 4th Floor, Nairobi, Kenya",
      phone: "+254 XXX XXX XXX",
      email: "nairobi@jibomarealtors.co.ke",
      coordinates: { lat: -1.2921, lng: 36.8219 },
    },
    {
      city: "Mombasa",
      address: "Nyali Centre, Mombasa, Kenya",
      phone: "+254 XXX XXX XXX",
      email: "mombasa@jibomarealtors.co.ke",
      coordinates: { lat: -4.0435, lng: 39.6682 },
    },
  ],
};

export function defaultSEO(title?: string, description?: string) {
  return {
    title: title
      ? `${title} | Jiboma Realtors`
      : "Jiboma Realtors | Premium Real Estate in Nairobi & Mombasa",
    description: description || siteConfig.description,
  };
}