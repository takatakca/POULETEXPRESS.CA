/**
 * Editorial directory of every place Poulet Express can be found online.
 *
 * Strictly derived from `external-presence.ts` and `locations.ts` — no URL,
 * rating or review text is invented here.
 */

import { externalPresence } from "@/config/external-presence";
import { pppBusiness } from "@/config/business";
import { NDG_LOCATION_ID, restaurantLocations } from "@/config/locations";

export type PresenceCategory = "social" | "review" | "directory" | "ordering" | "legacy";
export type PresenceStatus = "active" | "legacy" | "unverified";
export type PresenceIconKey =
  | "facebook"
  | "instagram"
  | "tiktok"
  | "x"
  | "google"
  | "yelp"
  | "tripadvisor"
  | "birdeye"
  | "resto-en-ligne"
  | "trustindex"
  | "too-good-to-go"
  | "order-online"
  | "setmore"
  | "linktree"
  | "uber-eats"
  | "doordash"
  | "skip";

export interface PresenceRecord {
  id: string;
  name: string;
  category: PresenceCategory;
  url: string | null;
  /** "brand" or a `RestaurantLocation.id`. */
  locationScope: "brand" | string;
  status: PresenceStatus;
  blurbEn: string;
  blurbFr: string;
  iconKey: PresenceIconKey;
}

const ndg = restaurantLocations.find((l) => l.id === NDG_LOCATION_ID)!;

const social = (
  id: string,
  name: string,
  iconKey: PresenceIconKey,
  url: string | null,
): PresenceRecord => ({
  id: `social-${id}-brand`,
  name,
  category: "social",
  url,
  locationScope: "brand",
  status: url ? "active" : "unverified",
  blurbEn: `Poulet Express on ${name}.`,
  blurbFr: `Poulet Express sur ${name}.`,
  iconKey,
});

/** Only destinations that exist for Poulet Express. A record without a URL is never shown as live. */
export const presenceDirectory: PresenceRecord[] = [
  social("facebook", "Facebook", "facebook", externalPresence.social.facebook),
  social("instagram", "Instagram", "instagram", externalPresence.social.instagram),
  social("tiktok", "TikTok", "tiktok", externalPresence.social.tiktok),
  social("x", "X", "x", externalPresence.social.x),
  {
    id: "google-business-brand",
    name: "Google",
    category: "review",
    url: pppBusiness.google.listingUrl,
    locationScope: NDG_LOCATION_ID,
    status: pppBusiness.google.listingUrl ? "active" : "unverified",
    blurbEn: "Poulet Express on Google Maps.",
    blurbFr: "Poulet Express sur Google Maps.",
    iconKey: "google",
  },
  {
    id: "ordering-doordash",
    name: "DoorDash",
    category: "ordering",
    url: externalPresence.ordering.doorDash,
    locationScope: NDG_LOCATION_ID,
    status: externalPresence.ordering.doorDash ? "active" : "unverified",
    blurbEn: "Order Poulet Express for delivery on DoorDash.",
    blurbFr: "Commandez Poulet Express en livraison sur DoorDash.",
    iconKey: "doordash",
  },
];

export function presenceByCategory(category: PresenceCategory) {
  return presenceDirectory.filter((p) => p.category === category);
}

export function activePresence() {
  return presenceDirectory.filter((p) => p.status !== "legacy");
}

export function legacyPresence() {
  return presenceDirectory.filter((p) => p.status === "legacy");
}

/** Records that are current AND actually have a destination to send people to. */
export function livePresence(category?: PresenceCategory) {
  return presenceDirectory.filter(
    (p) => p.status !== "legacy" && !!p.url && (!category || p.category === category),
  );
}

/** Factual counts for the page header — derived, never hardcoded. */
export function presenceCounts() {
  const live = livePresence();
  return {
    total: live.length,
    social: live.filter((p) => p.category === "social").length,
    ordering: live.filter((p) => p.category === "ordering").length,
    reviews: live.filter((p) => p.category === "review" || p.category === "directory").length,
  };
}

/** Short, human location context for a record ("NDG", "Montréal-Nord"…). */
export function presenceLocationLabel(record: PresenceRecord): string | null {
  if (record.locationScope === "brand") return null;
  return restaurantLocations.find((l) => l.id === record.locationScope)?.neighborhood ?? null;
}

export { ndg };
