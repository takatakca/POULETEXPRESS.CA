import { describe, expect, it } from "vitest";
import {
  BRANDS,
  GROUP_PHONE,
  KITCHENS,
  brandDishIds,
  formatTime,
  hoursText,
  isPreviewHost,
  listKitchens,
  orderLinkUrl,
  resolveBrandId,
  uuidToBase64Url,
} from "@/config/brands";
import { cloverPhotoIds } from "@/data/clover/photos.generated";
import { factualAbout, itemForClover, llmsTxt } from "@/lib/brand/facts";
import { brandJsonLd } from "@/lib/brand/schema";

const brand = BRANDS[0]!;

describe("Poulet Express brand", () => {
  it("is the only brand of this site, on pouletexpress.ca", () => {
    expect(BRANDS).toHaveLength(1);
    expect(brand.name).toBe("Poulet Express");
    expect(brand.domain).toBe("pouletexpress.ca");
  });

  it("shows 10 real dishes, each with a Clover slot and a photo", () => {
    const ids = brandDishIds(brand);
    expect(ids).toHaveLength(10);
    for (const id of [...ids, ...brand.heroItems]) {
      expect(itemForClover(id), id).not.toBeNull();
      expect(cloverPhotoIds.includes(id), `${id} photo`).toBe(true);
    }
  });

  it("serves NDG and Saint-Léonard only, 11:00–23:00 every day (owner, 2026-12-05)", () => {
    expect(listKitchens(brand)).toEqual(["ndg", "st-leonard"]);
    expect(KITCHENS.ndg.street).toBe("6280 Av Somerled");
    expect(KITCHENS.ndg.postalCode).toBe("H3X 2B6");
    expect(KITCHENS["st-leonard"].street).toBe("5839 Rue Jean-Talon E");
    expect(KITCHENS["st-leonard"].postalCode).toBe("H1S 1M4");
    for (const k of Object.values(KITCHENS)) {
      expect(k.hours).toEqual({ opens: "11:00", closes: "23:00" });
    }
    expect(hoursText(KITCHENS.ndg, "fr")).toBe("Tous les jours, de 11 h à 23 h");
  });

  it("uses the group phone 450-999-4999 everywhere", () => {
    expect(GROUP_PHONE.e164).toBe("+14509994999");
    expect(brand.phone).toBeNull();
    const ld = JSON.stringify(brandJsonLd(brand));
    expect(ld).toContain("+14509994999");
    expect(llmsTxt(brand)).toContain("(450) 999-4999");
  });

  it("gives the same address in the page facts, llms.txt and schema.org", () => {
    const about = factualAbout(brand, "fr");
    const llms = llmsTxt(brand);
    const ld = JSON.stringify(brandJsonLd(brand));
    for (const k of Object.values(KITCHENS)) {
      expect(about).toContain(k.street);
      expect(llms).toContain(k.street);
      expect(ld).toContain(k.street);
      expect(ld).toContain(k.postalCode);
    }
  });

  it("never carries PPP, other brands, Hochelaga, 24/7, ghost wording or « boisson » in what visitors read", () => {
    const text = [
      JSON.stringify(BRANDS),
      llmsTxt(brand),
      factualAbout(brand, "fr"),
      factualAbout(brand, "en"),
      JSON.stringify(brandJsonLd(brand)),
    ].join("\n");
    expect(text).not.toMatch(/\bPPP\b/);
    expect(text).not.toMatch(/pppmtl|po poulet|popoulet|27982486/i);
    expect(text).not.toMatch(/hochelaga/i);
    expect(text).not.toMatch(/24\s*\/\s*7|24 ?h\b/i);
    expect(text).not.toMatch(/ghost|virtu|delivery[- ]only|livraison seulement|cuisine fantôme/i);
    expect(text).not.toMatch(/boisson/i);
  });

  it("links only the DoorDash store on record, never a guessed Uber Eats or Skip link", () => {
    const links = brand.kitchens.flatMap((k) => k.orderLinks);
    expect(links.map((l) => l.platform)).toEqual(["doordash"]);
    expect(orderLinkUrl(links[0]!, "fr")).toBe("https://www.doordash.com/fr-CA/store/32501399/");
  });
});

describe("domain → brand", () => {
  it("resolves the site's own hosts, previews and any other host to Poulet Express", () => {
    for (const host of [
      "pouletexpress.ca",
      "www.pouletexpress.ca",
      "POULETEXPRESS.CA:443",
      "pouletexpress-ca.31-220-96-134.sslip.io",
      "",
      "evil.example.com",
    ]) {
      expect(resolveBrandId(host), host).toBe("ppp");
    }
    expect(isPreviewHost("pouletexpress-ca.31-220-96-134.sslip.io")).toBe(true);
    expect(isPreviewHost("pouletexpress.ca")).toBe(false);
  });
});

describe("helpers", () => {
  it("builds the Uber Eats store id from the store uuid", () => {
    expect(uuidToBase64Url("3ca49ac1-fb4c-562d-b066-0389875f24eb")).toBe("PKSawftMVi2wZgOJh18k6w");
  });

  it("writes hours the Québec way", () => {
    expect(formatTime("16:30", "fr")).toBe("16 h 30");
    expect(formatTime("03:15", "en")).toBe("3:15 AM");
    expect(formatTime("09:00", "fr")).toBe("9 h");
  });
});
