import { MapPin } from "lucide-react";
import { usePPP } from "@/context/ppp-store";
import { confirmedLocations72, pendingLocations72 } from "@/config/locations-72";

/**
 * Les 72 emplacements en centres d'achat (Montréal, Laval, Laurentides) :
 * 67 adresses affichées, 5 « à venir » sans adresse. Même section, à
 * l'identique, sur chaque site de marque cloné de pppmtl.
 */
export function Locations72Section() {
  const { t } = usePPP();
  return (
    <section
      className="mt-14"
      aria-label={t(
        "72 mall locations",
        "72 emplacements en centres d'achat",
        "72 ubicaciones en centros comerciales",
      )}
    >
      <h2 className="font-display text-2xl uppercase leading-none">
        {t(
          "Our 72 mall locations",
          "Nos 72 emplacements en centres d'achat",
          "Nuestras 72 ubicaciones en centros comerciales",
        )}
      </h2>
      <p className="mt-3 max-w-2xl text-sm text-muted-foreground">
        {t(
          "Montréal, Laval and the Laurentians. Order by phone at (450) 999-4999 — delivery $5.00.",
          "Montréal, Laval et les Laurentides. Commande par téléphone au (450) 999-4999 — livraison 5,00 $.",
          "Montreal, Laval y los Laurentides. Pedidos por teléfono al (450) 999-4999 — entrega $5.00.",
        )}
      </p>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {confirmedLocations72.map((l) => (
          <li key={l.id} className="border border-border bg-card p-4">
            <h3 className="font-display text-lg uppercase leading-tight">{l.name}</h3>
            <p className="mt-1 text-xs font-bold uppercase tracking-wide text-muted-foreground">
              {l.region}
            </p>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                {l.address}, {l.city} ({l.province}) {l.postal_code}
              </span>
            </p>
          </li>
        ))}
        {pendingLocations72.map((l) => (
          <li key={l.id} className="border border-dashed border-border bg-card p-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <h3 className="font-display text-lg uppercase leading-tight">{l.name}</h3>
              <span className="border border-accent px-2 py-0.5 text-xs font-bold uppercase tracking-wide text-accent">
                {t("Coming soon", "À venir", "Próximamente")}
              </span>
            </div>
            <p className="mt-1 text-xs font-bold uppercase tracking-wide text-muted-foreground">
              {l.region}
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}
