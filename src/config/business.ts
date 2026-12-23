/**
 * Canonical customer-facing business record for the Poulet Express website.
 *
 * Single source of truth: no component may hardcode the address, phone,
 * Google identity or social URLs. Values marked `null` are NOT confirmed and
 * must render as a truthful fallback rather than an invented value.
 */

import { currentBrandSameAs } from "@/config/external-presence";

export interface GoogleProfileSnapshot {
  /** Owner-supplied Google listing values. Replace with a live sync later. */
  rating: number | null;
  reviewCount: number | null;
  priceRange: string | null;
  /** ISO date of the last verified read of the Google listing. */
  lastSyncedAt: string | null;
}

export type DayKey =
  "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday" | "sunday";

export interface HoursConfig {
  /** null = weekly hours not confirmed yet. Never invent a schedule. */
  weekly: Record<DayKey, { opens: string; closes: string }[]> | null;
  specialHours: Array<{ date: string; opens: string; closes: string }> | null;
  holidayHours: Array<{ date: string; label: string; closed: boolean }> | null;
  temporaryClosure: { from: string; to: string | null; reason: string } | null;
  /** Short status string as last seen on the Google listing. */
  currentStatusNote: string | null;
}

const e164 = "+14509994999";

const ALL_DAYS_11_23 = [{ opens: "11:00", closes: "23:00" }];

export const pppBusiness = {
  brandName: "Poulet Express",
  locationName: "Notre Dame de Grace",
  shortLocationName: "NDG",
  displayName: "Poulet Express (Notre Dame de Grace)",
  neighbourhood: "Notre-Dame-de-Grâce",

  address: {
    line1: "6280 Av. Somerled",
    city: "Montréal",
    province: "QC",
    postalCode: "H3X 2B6",
    country: "Canada",
    get oneLine() {
      return "6280 Av. Somerled, Montréal, QC H3X 2B6";
    },
  },

  phone: {
    display: "(450) 999-4999",
    e164,
    href: `tel:${e164}`,
  },

  /** Dedicated AI ordering line — null until provisioned. */
  aiOrderPhone: null as { display: string; e164: string; href: string } | null,

  website: "https://pouletexpress.ca/",

  /** No Google Business Profile of Poulet Express is confirmed yet: nothing is invented, directions use the address. */
  google: {
    fid: null as string | null,
    ludocid: null as string | null,
    listingUrl: null as string | null,
    reviewsUrl: null as string | null,
    directionsUrl:
      "https://www.google.com/maps/dir/?api=1&destination=" +
      encodeURIComponent("Poulet Express, 6280 Av. Somerled, Montréal, QC H3X 2B6"),
    embedUrl:
      "https://www.google.com/maps?q=" +
      encodeURIComponent("Poulet Express, 6280 Av. Somerled, Montréal, QC H3X 2B6") +
      "&output=embed",
  },

  /** Owner-supplied listing snapshot. None yet for Poulet Express: never show a rating until a real one exists. */
  googleProfile: {
    rating: null,
    reviewCount: null,
    priceRange: null,
    lastSyncedAt: null,
  } as GoogleProfileSnapshot,

  /** Owner directive 2026-12-05: 11:00–23:00 every day (the 16:00–03:00 exception belongs to Poulet Express NDG only). */
  hours: {
    weekly: {
      monday: ALL_DAYS_11_23,
      tuesday: ALL_DAYS_11_23,
      wednesday: ALL_DAYS_11_23,
      thursday: ALL_DAYS_11_23,
      friday: ALL_DAYS_11_23,
      saturday: ALL_DAYS_11_23,
      sunday: ALL_DAYS_11_23,
    },
    specialHours: null,
    holidayHours: null,
    temporaryClosure: null,
    currentStatusNote: null,
  } satisfies HoursConfig,

  serviceOptions: [
    { id: "pickup", en: "Pickup", fr: "Cueillette" },
    { id: "delivery", en: "Delivery", fr: "Livraison" },
  ],

  /** Poulet Express social profiles: none confirmed yet (null renders nothing). */
  social: {
    instagram: null as string | null,
    facebook: null as string | null,
    x: null as string | null,
    pinterest: null as string | null,
  },

  legacyExternalMenuUrl: null as string | null,
} as const;

/**
 * Only confirmed Poulet Express profiles (none yet besides the website).
 */
export const businessSameAs = [pppBusiness.website, ...currentBrandSameAs];

/** Restaurant / LocalBusiness JSON-LD built only from confirmed fields. */
export function businessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Restaurant",
    name: pppBusiness.displayName,
    url: pppBusiness.website,
    telephone: pppBusiness.phone.e164,
    priceRange: pppBusiness.googleProfile.priceRange ?? undefined,
    servesCuisine: ["Fried chicken", "Chicken wings", "Poutine"],
    address: {
      "@type": "PostalAddress",
      streetAddress: pppBusiness.address.line1,
      addressLocality: pppBusiness.address.city,
      addressRegion: pppBusiness.address.province,
      postalCode: pppBusiness.address.postalCode,
      addressCountry: "CA",
    },
    hasMap: pppBusiness.google.listingUrl ?? undefined,
    sameAs: businessSameAs,
    aggregateRating:
      pppBusiness.googleProfile.rating && pppBusiness.googleProfile.reviewCount
        ? {
            "@type": "AggregateRating",
            ratingValue: pppBusiness.googleProfile.rating,
            reviewCount: pppBusiness.googleProfile.reviewCount,
          }
        : undefined,
  };
}
