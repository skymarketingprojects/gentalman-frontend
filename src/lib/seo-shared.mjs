import rawData from "../data/locations.json" with { type: "json" };

export const SITE_URL = rawData.siteUrl.replace(/\/+$/, "");

function buildStoreSchema(location) {
  const canonicalUrl = `${SITE_URL}/locations/${location.slug}`;
  const opens = location.opensAt10 ? "10:00" : "11:00";

  const schema = {
    "@type": "ClothingStore",
    "@id": `${canonicalUrl}#store`,
    name: location.title,
    alternateName: location.hindiName || undefined,
    url: canonicalUrl,
    image: `${SITE_URL}${location.image}`,
    telephone: "+91-96494-17777",
    email: rawData.brand.email,
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress: location.address,
      addressLocality: "Gurugram",
      addressRegion: "Haryana",
      postalCode: location.postalCode,
      addressCountry: "IN",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens,
        closes: "21:00",
      },
    ],
    hasMap: location.mapsUrl,
    parentOrganization: {
      "@id": `${SITE_URL}/#organization`,
    },
    sameAs: [rawData.brand.socials.instagram, rawData.brand.socials.facebook],
  };

  if (location.coordinates) {
    schema.geo = {
      "@type": "GeoCoordinates",
      latitude: location.coordinates.lat,
      longitude: location.coordinates.lng,
    };
  }

  if (location.rating !== null && location.reviewCount !== null) {
    schema.aggregateRating = {
      "@type": "AggregateRating",
      ratingValue: location.rating,
      reviewCount: location.reviewCount,
      bestRating: 5,
      worstRating: 1,
    };
  }

  return schema;
}

function buildOrganizationSchema() {
  return {
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: rawData.brand.name,
    url: `${SITE_URL}/`,
    logo: `${SITE_URL}/images/brand-logo.jpeg`,
    email: rawData.brand.email,
    telephone: "+91-96494-17777",
    sameAs: [
      rawData.brand.socials.instagram,
      rawData.brand.socials.facebook,
    ],
  };
}

export function getSeoPayload(location) {
  if (!location) {
    const title = "Gentlemen Cut & Stitch | Gurugram Boutiques - The Raymond Shop";
    const description =
      "Explore all 4 Gentlemen Cut & Stitch (The Raymond Shop) bespoke tailoring and imported fabric boutiques across Sector 109, Sector 70, Sector 83, and Sector 67 in Gurugram.";
    const canonical = `${SITE_URL}/`;
    const image = `${SITE_URL}/images/web-hero.jpg`;

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        buildOrganizationSchema(),
        {
          "@type": "ItemList",
          "@id": `${SITE_URL}/#locations`,
          name: "Gentlemen Cut & Stitch Gurugram Boutiques",
          numberOfItems: rawData.locations.length,
          itemListElement: rawData.locations.map((loc, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: loc.title,
            url: `${SITE_URL}/locations/${loc.slug}`,
          })),
        },
        ...rawData.locations.map((loc) => buildStoreSchema(loc)),
      ],
    };

    return { title, description, canonical, image, jsonLd };
  }

  const canonical = `${SITE_URL}/locations/${location.slug}`;
  const title = `${rawData.brand.name}, ${location.shortName} | ${location.mall}, Gurugram`;
  const ratingText =
    location.rating !== null ? `Rated ${location.rating.toFixed(1)}/5 on Google Maps. ` : "";
  const description = `Visit ${rawData.brand.name} at ${location.shortAddress}. ${ratingText}Hours: ${location.hoursToday}. Bespoke tailoring and imported Raymond & Siyaram fabrics.`;
  const image = `${SITE_URL}${location.image}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildOrganizationSchema(),
      buildStoreSchema(location),
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "All Locations",
            item: `${SITE_URL}/`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: location.shortName,
            item: canonical,
          },
        ],
      },
    ],
  };

  return { title, description, canonical, image, jsonLd };
}
