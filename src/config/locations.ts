/**
 * Location registry of Poulet Express (NDG and Saint-Léonard).
 *
 * Rules enforced here:
 * - `lifecycleStatus` (store lifecycle) is NOT the same as "open right now".
 *   Live open/closed is only derived when `hours.weekly` is configured.
 * - Every external destination is per-location. Global brand accounts live in
 *   `brandSocial`; a location falls back to them only when it has none.
 * - `null` means "not confirmed yet" and must render as a truthful fallback.
 *   Never invent a phone, hour, price or storefront link.
 */

import { pppBusiness } from "@/config/business";
import { externalPresence } from "@/config/external-presence";

export type LocationLifecycle = "open" | "coming_soon" | "closed" | "temporarily_closed";

export interface LocationOrdering {
  /** Poulet Express Direct in-app ordering is available for this store. */
  direct: boolean;
  uberEats: string | null;
  doorDash: string | null;
  skip: string | null;
  tooGoodToGo: string | null;
  clover: string | null;
}

export interface LocationSocial {
  facebook: string | null;
  instagram: string | null;
  tiktok: string | null;
  x: string | null;
}

export interface LocationGoogle {
  listingUrl: string | null;
  reviewsUrl: string | null;
  directionsUrl: string | null;
  embedUrl: string | null;
  rating: number | null;
  reviewCount: number | null;
  lastSyncedAt: string | null;
}

export interface LocationSupport {
  /** Who the customer must contact for an order placed on each channel. */
  directPhone: string | null;
  directPhoneDisplay: string | null;
  email: string | null;
  marketplaceNote: boolean;
}

export interface RestaurantLocation {
  id: string;
  slug: string;
  displayName: string;
  neighborhood: string;
  address: string;
  city: string;
  province: string;
  postalCode: string | null;
  phone: { display: string; e164: string } | null;
  lifecycleStatus: LocationLifecycle;
  /** Short truthful note when hours are not configured. */
  statusNote: string | null;
  openingHours: Record<string, { opens: string; closes: string }[]> | null;
  specialHours: Array<{ date: string; label: string }> | null;
  google: LocationGoogle;
  social: LocationSocial;
  ordering: LocationOrdering;
  discovery: { birdeye: string | null; restoEnLigne: string | null };
  legacy: Record<string, string>;
  support: LocationSupport;
  /** "verified" = this store's menu/prices have been confirmed for display. */
  menuScope: "verified" | "not-published";
  seo: { titleEn: string; titleFr: string; descriptionEn: string; descriptionFr: string };
  storyEn: string | null;
  storyFr: string | null;
}

/** Accounts that belong to the brand, not to one storefront. */
export const brandSocial = {
  facebook: externalPresence.social.facebook,
  instagram: externalPresence.social.instagram,
  tiktok: externalPresence.social.tiktok,
  x: externalPresence.social.x,
};

function mapsFor(query: string) {
  const q = encodeURIComponent(query);
  return {
    directionsUrl: `https://www.google.com/maps/dir/?api=1&destination=${q}`,
    embedUrl: `https://www.google.com/maps?q=${q}&output=embed`,
  };
}

const emptyOrdering: LocationOrdering = {
  direct: false,
  uberEats: null,
  doorDash: null,
  skip: null,
  tooGoodToGo: null,
  clover: null,
};

const emptySocial: LocationSocial = { facebook: null, instagram: null, tiktok: null, x: null };

export const NDG_LOCATION_ID = "loc-ndg-somerled";

const OPEN_11_23 = {
  monday: [{ opens: "11:00", closes: "23:00" }],
  tuesday: [{ opens: "11:00", closes: "23:00" }],
  wednesday: [{ opens: "11:00", closes: "23:00" }],
  thursday: [{ opens: "11:00", closes: "23:00" }],
  friday: [{ opens: "11:00", closes: "23:00" }],
  saturday: [{ opens: "11:00", closes: "23:00" }],
  sunday: [{ opens: "11:00", closes: "23:00" }],
};

const SERVES_EN =
  "fried chicken, wings and nuggets, burgers, poutine and the full Poulet Express menu";
const SERVES_FR =
  "poulet frit, ailes et croquettes, burgers, poutine et tout le menu Poulet Express";

export const restaurantLocations: RestaurantLocation[] = [
  {
    id: NDG_LOCATION_ID,
    slug: "ndg",
    displayName: "Poulet Express — Notre-Dame-de-Grâce",
    neighborhood: "Notre-Dame-de-Grâce",
    address: pppBusiness.address.line1,
    city: pppBusiness.address.city,
    province: pppBusiness.address.province,
    postalCode: pppBusiness.address.postalCode,
    phone: { display: pppBusiness.phone.display, e164: pppBusiness.phone.e164 },
    lifecycleStatus: "open",
    statusNote: pppBusiness.hours.currentStatusNote,
    openingHours: OPEN_11_23,
    specialHours: null,
    google: {
      listingUrl: pppBusiness.google.listingUrl,
      reviewsUrl: pppBusiness.google.reviewsUrl,
      directionsUrl: pppBusiness.google.directionsUrl,
      embedUrl: pppBusiness.google.embedUrl,
      rating: pppBusiness.googleProfile.rating,
      reviewCount: pppBusiness.googleProfile.reviewCount,
      lastSyncedAt: pppBusiness.googleProfile.lastSyncedAt,
    },
    social: emptySocial,
    ordering: {
      direct: true,
      uberEats: externalPresence.ordering.uberEats,
      doorDash: externalPresence.ordering.doorDash,
      skip: externalPresence.ordering.skip,
      tooGoodToGo: null,
      clover: null,
    },
    discovery: { birdeye: null, restoEnLigne: null },
    legacy: {},
    support: {
      directPhone: pppBusiness.phone.e164,
      directPhoneDisplay: pppBusiness.phone.display,
      email: null,
      marketplaceNote: true,
    },
    menuScope: "verified",
    seo: {
      titleEn: "Poulet Express NDG — 6280 Av. Somerled, Montréal",
      titleFr: "Poulet Express NDG — 6280 av. Somerled, Montréal",
      descriptionEn: `Order ${SERVES_EN} for pickup or delivery from Poulet Express in Notre-Dame-de-Grâce.`,
      descriptionFr: `Commandez ${SERVES_FR} pour emporter ou en livraison chez Poulet Express à Notre-Dame-de-Grâce.`,
    },
    storyEn: null,
    storyFr: null,
  },
  {
    id: "loc-saint-leonard",
    slug: "saint-leonard",
    displayName: "Poulet Express — Saint-Léonard",
    neighborhood: "Saint-Léonard",
    address: "5839 Rue Jean-Talon E",
    city: "Montréal",
    province: "QC",
    postalCode: "H1S 1M4",
    phone: { display: pppBusiness.phone.display, e164: pppBusiness.phone.e164 },
    lifecycleStatus: "open",
    statusNote: null,
    openingHours: OPEN_11_23,
    specialHours: null,
    google: {
      listingUrl: null,
      reviewsUrl: null,
      ...mapsFor("Poulet Express, 5839 Rue Jean-Talon E, Montréal, QC H1S 1M4"),
      rating: null,
      reviewCount: null,
      lastSyncedAt: null,
    },
    social: emptySocial,
    ordering: {
      ...emptyOrdering,
      doorDash: externalPresence.ordering.doorDash,
    },
    discovery: { birdeye: null, restoEnLigne: null },
    legacy: {},
    support: {
      directPhone: pppBusiness.phone.e164,
      directPhoneDisplay: pppBusiness.phone.display,
      email: null,
      marketplaceNote: false,
    },
    menuScope: "not-published",
    seo: {
      titleEn: "Poulet Express Saint-Léonard — 5839 Rue Jean-Talon E, Montréal",
      titleFr: "Poulet Express Saint-Léonard — 5839 rue Jean-Talon E, Montréal",
      descriptionEn: `Order ${SERVES_EN} for pickup or delivery from Poulet Express in Saint-Léonard.`,
      descriptionFr: `Commandez ${SERVES_FR} pour emporter ou en livraison chez Poulet Express à Saint-Léonard.`,
    },
    storyEn: null,
    storyFr: null,
  },
];

export const openLocations = restaurantLocations.filter((l) => l.lifecycleStatus === "open");
export const comingSoonLocations = restaurantLocations.filter(
  (l) => l.lifecycleStatus === "coming_soon",
);
export const pastLocations = restaurantLocations.filter(
  (l) => l.lifecycleStatus === "closed" || l.lifecycleStatus === "temporarily_closed",
);

export function locationBySlug(slug: string) {
  return restaurantLocations.find((l) => l.slug === slug);
}

export function locationById(id: string) {
  return restaurantLocations.find((l) => l.id === id);
}

/** Only OPEN stores with Poulet Express Direct enabled can start an in-app order. */
export function canOrder(loc: RestaurantLocation) {
  return loc.lifecycleStatus === "open" && loc.ordering.direct;
}

export function locationSocial(loc: RestaurantLocation) {
  return {
    facebook: loc.social.facebook ?? brandSocial.facebook,
    instagram: loc.social.instagram ?? brandSocial.instagram,
    tiktok: loc.social.tiktok ?? brandSocial.tiktok,
    x: loc.social.x ?? brandSocial.x,
  };
}

export const defaultLocation = restaurantLocations[0]!;
