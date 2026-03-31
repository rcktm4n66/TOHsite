export function LocalBusinessSchema() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    "name": "The Organic Handyman",
    "description": "Professional handyman and renovation services in Orangeville and surrounding areas. Kitchen renovations, bathroom renovations, basement finishing, decks, fencing, and general handyman services. Fair Trade Quality. Built with Intention.",
    "url": "https://theorganichandyman.ca",
    "telephone": "+1-519-573-6000",
    "email": "info@theorganichandyman.ca",
    "foundingDate": "2012",
    "priceRange": "$$",
    "image": "/images/organic-handyman-logo.png",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Orangeville",
      "addressRegion": "ON",
      "addressCountry": "CA"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": "43.9198",
      "longitude": "-80.0943"
    },
    "areaServed": [
      { "@type": "City", "name": "Orangeville", "containedInPlace": { "@type": "AdministrativeArea", "name": "Ontario" } },
      { "@type": "City", "name": "Caledon", "containedInPlace": { "@type": "AdministrativeArea", "name": "Ontario" } },
      { "@type": "City", "name": "Brampton", "containedInPlace": { "@type": "AdministrativeArea", "name": "Ontario" } },
      { "@type": "City", "name": "Mississauga", "containedInPlace": { "@type": "AdministrativeArea", "name": "Ontario" } },
      { "@type": "City", "name": "Bolton", "containedInPlace": { "@type": "AdministrativeArea", "name": "Ontario" } },
      { "@type": "City", "name": "Georgetown", "containedInPlace": { "@type": "AdministrativeArea", "name": "Ontario" } },
      { "@type": "City", "name": "Shelburne", "containedInPlace": { "@type": "AdministrativeArea", "name": "Ontario" } },
      { "@type": "City", "name": "Mono", "containedInPlace": { "@type": "AdministrativeArea", "name": "Ontario" } },
      { "@type": "City", "name": "Erin", "containedInPlace": { "@type": "AdministrativeArea", "name": "Ontario" } },
      { "@type": "City", "name": "Acton", "containedInPlace": { "@type": "AdministrativeArea", "name": "Ontario" } }
    ],
    "openingHoursSpecification": [
      {
        "@type": "OpeningHoursSpecification",
        "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
        "opens": "08:00",
        "closes": "18:00"
      }
    ],
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": "4.8",
      "reviewCount": "25",
      "bestRating": "5",
      "worstRating": "1"
    },
    "hasOfferCatalog": {
      "@type": "OfferCatalog",
      "name": "Handyman & Renovation Services",
      "itemListElement": [
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Kitchen Renovations",
            "description": "Complete kitchen remodeling including cabinets, countertops, backsplash, flooring, and fixtures."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Bathroom Renovations",
            "description": "Full bathroom renovations including tiling, vanities, showers, tubs, and accessibility upgrades."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Basement Renovations",
            "description": "Basement finishing and renovations including framing, drywall, flooring, and custom builds."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Decks & Fencing",
            "description": "Custom deck building, fence installation, and outdoor living space construction."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "Flooring",
            "description": "Hardwood, laminate, vinyl, and tile flooring installation and refinishing."
          }
        },
        {
          "@type": "Offer",
          "itemOffered": {
            "@type": "Service",
            "name": "General Handyman Services",
            "description": "Repairs, installations, painting, drywall patching, and home maintenance."
          }
        }
      ]
    },
    "sameAs": [
      "https://trustedpros.ca/company/the-organic-handyman",
      "https://www.facebook.com/theorganichandyman/"
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function BreadcrumbSchema({ items }: { items: { name: string; url: string }[] }) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}

export function ServiceSchema({ 
  name, 
  description, 
  areaServed 
}: { 
  name: string; 
  description: string; 
  areaServed?: string[];
}) {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Service",
    "serviceType": name,
    "name": name,
    "description": description,
    "provider": {
      "@type": "HomeAndConstructionBusiness",
      "name": "The Organic Handyman",
      "telephone": "+1-519-573-6000"
    },
    "areaServed": areaServed || ["Orangeville", "Caledon", "Brampton", "Mississauga", "Bolton", "Georgetown"]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
