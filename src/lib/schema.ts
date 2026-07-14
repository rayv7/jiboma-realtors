export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: "Jiboma Realtors",
    description:
      "Premium real estate agency in Kenya specializing in luxury property sales, rentals, and valuations across Nairobi and Mombasa.",
    url: "https://jibomarealtors.co.ke",
    logo: "https://jibomarealtors.co.ke/favicon.svg",
    telephone: "+254 XXX XXX XXX",
    email: "info@jibomarealtors.co.ke",
    areaServed: [
      { "@type": "City", name: "Nairobi" },
      { "@type": "City", name: "Mombasa" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: "Westlands Business Park, 4th Floor",
      addressLocality: "Nairobi",
      addressCountry: "KE",
    },
    sameAs: [
      "https://facebook.com/jibomarealtors",
      "https://twitter.com/jibomarealtors",
      "https://instagram.com/jibomarealtors",
    ],
  };
}

export function listingSchema(listing: {
  title: string;
  slug: string;
  price: number;
  bedrooms: number;
  bathrooms: number;
  sqm: number;
  description: string;
  city: string;
  neighborhood: string;
  images: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: listing.title,
    url: `https://jibomarealtors.co.ke/listings/${listing.slug}`,
    description: listing.description,
    image: listing.images[0],
    numberOfRooms: listing.bedrooms,
    numberOfBathroomsTotal: listing.bathrooms,
    floorSize: {
      "@type": "QuantitativeValue",
      value: listing.sqm,
      unitCode: "MTK",
    },
    offers: {
      "@type": "Offer",
      price: listing.price,
      priceCurrency: "KES",
      availability: "https://schema.org/InStock",
    },
    address: {
      "@type": "PostalAddress",
      addressLocality: listing.city,
      addressRegion: listing.neighborhood,
      addressCountry: "KE",
    },
  };
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

export function articleSchema(post: {
  title: string;
  slug: string;
  description: string;
  date: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    url: `https://jibomarealtors.co.ke/blog/${post.slug}`,
    description: post.description,
    datePublished: post.date,
    image: post.image,
    publisher: {
      "@type": "Organization",
      name: "Jiboma Realtors",
      logo: "https://jibomarealtors.co.ke/favicon.svg",
    },
  };
}

export function localBusinessSchema(office: {
  city: string;
  address: string;
  phone: string;
  email: string;
  coordinates: { lat: number; lng: number };
}) {
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: `Jiboma Realtors - ${office.city}`,
    description: `Real estate agency in ${office.city}, Kenya.`,
    telephone: office.phone,
    email: office.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: office.address,
      addressLocality: office.city,
      addressCountry: "KE",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: office.coordinates.lat,
      longitude: office.coordinates.lng,
    },
    url: "https://jibomarealtors.co.ke",
    parentOrganization: {
      "@type": "RealEstateAgent",
      name: "Jiboma Realtors",
    },
  };
}