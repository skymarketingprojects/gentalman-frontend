import rawData from "./locations.json";

export interface AccessibilityFeature {
  label: string;
  available: boolean;
}

export interface OwnerUpdate {
  posted: string;
  headline: string;
  body: string;
  ctaLabel: string;
  ctaHref: string;
  tags: string[];
}

export interface LocationItem {
  slug: string;
  shortName: string;
  title: string;
  hindiName: string | null;
  mall: string;
  sector: string;
  postalCode: string;
  category: string;
  rating: number | null;
  reviewCount: number | null;
  reviewCountNote?: string;
  gmbVerified: boolean;
  established?: string;
  address: string;
  shortAddress: string;
  hoursToday: string;
  hoursNote: string;
  hasWheelchairParking: boolean;
  phone: string;
  phoneNote?: string;
  phoneHref: string;
  plusCode: string | null;
  coordinates: { lat: number; lng: number } | null;
  mapsUrl: string;
  highlights: string[];
  accessibility: AccessibilityFeature[];
  ownerUpdate: OwnerUpdate;
  services: string[];
  keywords: string[];
  image: string;
  imageWidth: number;
  imageHeight: number;
  imageAlt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_URL: string = rawData.siteUrl;
export const BRAND_INFO = rawData.brand;
export const LOCATIONS: LocationItem[] = rawData.locations;
export const FAQS: FaqItem[] = rawData.faqs;

export function getLocationBySlug(slug: string): LocationItem | undefined {
  return LOCATIONS.find((loc) => loc.slug === slug);
}
