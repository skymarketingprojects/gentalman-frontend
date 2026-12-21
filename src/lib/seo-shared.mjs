import rawData from "../data/locations.json" with { type: "json" };

export const SITE_URL = rawData.siteUrl.replace(/\/+$/, "");

const DEFAULT_GEO = { lat: 28.4595, lng: 77.0266 };
const HOME_HERO_ALT =
  "Bespoke embroidered black bandhgala suit tailored by Gentlemen Cut & Stitch, The Raymond Shop in Gurugram";

function buildStoreSchema(location) {
  const canonicalUrl = `${SITE_URL}/locations/${location.slug}/`;

  const schema = {
    "@type": "ClothingStore",
    "@id": `${canonicalUrl}#store`,
    name: location.title,
    alternateName: location.hindiName || undefined,
    description: `${rawData.brand.name} (${rawData.brand.subtitle}) at ${location.mall}, ${location.sector}. Authorized dealer of Raymond and Siyaram fabrics with in-house bespoke tailoring.`,
    url: canonicalUrl,
    image: `${SITE_URL}${location.image}`,
    keywords: location.keywords.join(", "),
    telephone: location.phoneHref
      ? location.phoneHref
          .replace(/^tel:/, "")
          .replace(/^\+91(\d{5})(\d{5})$/, "+91-$1-$2")
      : "+91-96494-17777",
    email: rawData.brand.email,
    priceRange: "$$",
    areaServed: {
      "@type": "City",
      name: "Gurugram",
    },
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
        opens: "11:00",
        closes: "21:00",
      },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `${location.shortName} Tailoring & Fabric Services`,
      itemListElement: location.services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: service,
        },
      })),
    },
    hasMap: location.mapsUrl,
    parentOrganization: {
      "@id": `${SITE_URL}/#organization`,
    },
    sameAs: [rawData.brand.socials.instagram, rawData.brand.socials.facebook],
  };

  if (location.accessibility.length > 0) {
    schema.amenityFeature = location.accessibility.map((feat) => ({
      "@type": "LocationFeatureSpecification",
      name: feat.label,
      value: feat.available,
    }));
  }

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
    alternateName: [rawData.brand.subtitle, "Gentlemen Cut n Stich"],
    description:
      "Authorized dealer of Raymond and Siyaram brands offering bespoke tailoring, imported suiting-shirting fabrics, and personal fittings across Gurugram.",
    url: `${SITE_URL}/`,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/icon-512.png`,
      width: 512,
      height: 512,
    },
    email: rawData.brand.email,
    telephone: "+91-96494-17777",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: "+91-96494-17777",
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi"],
    },
    sameAs: [
      rawData.brand.socials.instagram,
      rawData.brand.socials.facebook,
    ],
  };
}

function buildWebSiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: `${rawData.brand.name} — ${rawData.brand.subtitle}`,
    url: `${SITE_URL}/`,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },
  };
}

export function getSeoPayload(target) {
  if (!target) {
    const title = "Gentlemen Cut & Stitch | Raymond & Bespoke Tailoring, Gurugram";
    const description =
      "Visit 4 Gentlemen Cut & Stitch (The Raymond Shop) boutiques in Sector 109, 70, 83 & 67, Gurugram for bespoke tailoring & Raymond fabrics. Open 11 AM-9 PM.";
    const keywords = [
      ...new Set(rawData.locations.flatMap((loc) => loc.keywords)),
    ].join(", ");
    const canonical = `${SITE_URL}/`;
    const image = `${SITE_URL}/images/web-hero.jpg`;
    const imageAlt = HOME_HERO_ALT;
    const imageWidth = 1066;
    const imageHeight = 1600;
    const geoPosition = `${DEFAULT_GEO.lat};${DEFAULT_GEO.lng}`;
    const icbm = `${DEFAULT_GEO.lat}, ${DEFAULT_GEO.lng}`;

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        buildWebSiteSchema(),
        buildOrganizationSchema(),
        {
          "@type": "CollectionPage",
          "@id": `${SITE_URL}/#webpage`,
          url: canonical,
          name: title,
          description,
          keywords,
          inLanguage: "en-IN",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": `${SITE_URL}/#organization` },
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: image,
            width: imageWidth,
            height: imageHeight,
            caption: imageAlt,
          },
        },
        {
          "@type": "ItemList",
          "@id": `${SITE_URL}/#locations`,
          name: "Gentlemen Cut & Stitch Gurugram Boutiques",
          numberOfItems: rawData.locations.length,
          itemListElement: rawData.locations.map((loc, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: loc.title,
            url: `${SITE_URL}/locations/${loc.slug}/`,
          })),
        },
        ...rawData.locations.map((loc) => buildStoreSchema(loc)),
        {
          "@type": "FAQPage",
          "@id": `${SITE_URL}/#faq`,
          mainEntity: rawData.faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        },
      ],
    };

    return {
      title,
      description,
      keywords,
      canonical,
      image,
      imageAlt,
      imageWidth,
      imageHeight,
      geoPosition,
      icbm,
      jsonLd,
    };
  }

  if (target === "contact") {
    const sector83 =
      rawData.locations.find((loc) => loc.slug === "sector-83") ??
      rawData.locations[0];
    const canonical = `${SITE_URL}/contact/`;
    const title = `Contact ${rawData.brand.name} | Sector 83, Gurugram`;
    const description = `Contact ${rawData.brand.name} (${rawData.brand.subtitle}) at ${sector83.mall}, ${sector83.sector}. Call ${sector83.phone}. Open ${sector83.hoursToday}.`;
    const keywords = sector83.keywords.join(", ");
    const image = `${SITE_URL}${sector83.image}`;
    const imageAlt = sector83.imageAlt;
    const imageWidth = sector83.imageWidth;
    const imageHeight = sector83.imageHeight;
    const coords = sector83.coordinates ?? DEFAULT_GEO;
    const geoPosition = `${coords.lat};${coords.lng}`;
    const icbm = `${coords.lat}, ${coords.lng}`;
    const storeSchema = buildStoreSchema(sector83);

    const jsonLd = {
      "@context": "https://schema.org",
      "@graph": [
        buildWebSiteSchema(),
        buildOrganizationSchema(),
        {
          "@type": "ContactPage",
          "@id": `${canonical}#webpage`,
          url: canonical,
          name: title,
          description,
          keywords,
          inLanguage: "en-IN",
          isPartOf: { "@id": `${SITE_URL}/#website` },
          about: { "@id": storeSchema["@id"] },
          mainEntity: { "@id": storeSchema["@id"] },
          primaryImageOfPage: {
            "@type": "ImageObject",
            url: image,
            width: imageWidth,
            height: imageHeight,
            caption: imageAlt,
          },
        },
        storeSchema,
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
              name: "Contact",
              item: canonical,
            },
          ],
        },
      ],
    };

    return {
      title,
      description,
      keywords,
      canonical,
      image,
      imageAlt,
      imageWidth,
      imageHeight,
      geoPosition,
      icbm,
      jsonLd,
    };
  }

  const location = target;
  const canonical = `${SITE_URL}/locations/${location.slug}/`;
  const title = `${rawData.brand.name}, ${location.shortName} | ${location.mall}, Gurugram`;
  const ratingText =
    location.rating !== null ? `Rated ${location.rating.toFixed(1)}/5. ` : "";
  const description = `Visit ${rawData.brand.name} at ${location.mall}, ${location.sector}. ${ratingText}Open ${location.hoursToday}. Bespoke tailoring & Raymond fabrics.`;
  const keywords = location.keywords.join(", ");
  const image = `${SITE_URL}${location.image}`;
  const imageAlt = location.imageAlt;
  const imageWidth = location.imageWidth;
  const imageHeight = location.imageHeight;
  const coords = location.coordinates ?? DEFAULT_GEO;
  const geoPosition = `${coords.lat};${coords.lng}`;
  const icbm = `${coords.lat}, ${coords.lng}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildWebSiteSchema(),
      buildOrganizationSchema(),
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        keywords,
        inLanguage: "en-IN",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${canonical}#store` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: image,
          width: imageWidth,
          height: imageHeight,
          caption: imageAlt,
        },
      },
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

  return {
    title,
    description,
    keywords,
    canonical,
    image,
    imageAlt,
    imageWidth,
    imageHeight,
    geoPosition,
    icbm,
    jsonLd,
  };
}
