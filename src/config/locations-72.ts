/**
 * 72 emplacements en centres d'achat (ordre de Matt, 2026-12-14) — fichier
 * partagé à l'identique dans chaque dépôt de marque cloné de pppmtl.
 *
 * 67 emplacements `confirmed` sont affichés avec leur adresse; les 5
 * `pending` sont « à venir » et n'ont aucune adresse publiée (jamais
 * inventée). Aucune référence fiscale n'est publiée ici.
 */
import data from "@/data/locations-72.json";

export interface Location72 {
  id: number;
  region: string;
  name: string;
  address: string | null;
  city: string | null;
  province: string;
  postal_code: string | null;
  status: "confirmed" | "pending";
}

export const locations72: Location72[] = data.locations as Location72[];

export const confirmedLocations72 = locations72.filter((l) => l.status === "confirmed");
export const pendingLocations72 = locations72.filter((l) => l.status === "pending");
