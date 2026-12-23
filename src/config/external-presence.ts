/**
 * Single customer-facing registry of every external Poulet Express destination.
 *
 * Canonical business truth (address / phone / brand) lives in
 * `src/config/business.ts`. Nothing here may override it: marketplaces and
 * directories are links, never authority.
 */

export type OrderingProvider = "direct" | "uber_eats" | "doordash" | "skip";
export type SocialProvider = "facebook" | "instagram" | "tiktok" | "x" | "google";

export interface OrderingChannelConfig {
  id: Exclude<OrderingProvider, "direct">;
  name: string;
  /** The restaurant's storefront on that marketplace — where an order is placed. */
  orderingUrl: string;
  /** That marketplace's own help/support destination — never the storefront. */
  supportUrl: string;
  /** Where a placed order can be tracked on that marketplace, if different from supportUrl. */
  trackingUrl: string;
  /** Local brand asset. null renders the branded-text fallback card. */
  logo: string | null;
  labelEn: string;
  labelFr: string;
}

/** Strips marketing/tracking params while keeping the store path intact. */
function clean(url: string) {
  try {
    const u = new URL(url);
    for (const key of [...u.searchParams.keys()]) {
      if (/^(srsltid|utm_|_t$|_r$|mibextid|pl$|fbclid|gclid|s$|t$)/i.test(key)) {
        u.searchParams.delete(key);
      }
    }
    return u.toString().replace(/\?$/, "");
  } catch {
    return url;
  }
}

/**
 * Only storefronts confirmed for Poulet Express. DoorDash store 32501399 is the one on record (brand file, "Active");
 * Uber Eats and Skip links are not confirmed: they are absent, never guessed.
 */
export const orderingChannels: OrderingChannelConfig[] = [
  {
    id: "doordash",
    name: "DoorDash",
    orderingUrl: "https://www.doordash.com/en-CA/store/32501399/",
    supportUrl: "https://help.doordash.com/en-ca/consumers",
    trackingUrl: "https://www.doordash.com/orders/",
    logo: "/brands/doordash.svg",
    labelEn: "Order on DoorDash",
    labelFr: "Commander sur DoorDash",
  },
];

export const externalPresence = {
  ordering: {
    direct: null as string | null,
    uberEats: null as string | null,
    doorDash: orderingChannels[0]!.orderingUrl as string | null,
    skip: null as string | null,
  },
  /** No Poulet Express social profile is confirmed yet. */
  social: {
    facebook: null as string | null,
    facebookNdg: null as string | null,
    instagram: null as string | null,
    tiktok: null as string | null,
    x: null as string | null,
  },
  discovery: {
    google: null as string | null,
    birdeye: null as string | null,
    restoEnLigne: null as string | null,
  },
  legacy: {} as Record<string, string>,
} as const;

/** Brand social profiles safe to publish in structured data (only confirmed ones). */
export const currentBrandSameAs: string[] = [
  externalPresence.social.facebook,
  externalPresence.social.facebookNdg,
  externalPresence.social.instagram,
  externalPresence.social.tiktok,
  externalPresence.social.x,
].filter((u): u is string => typeof u === "string");
