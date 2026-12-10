import { useBrand } from "@/context/brand";
import { brandMarkSvg } from "@/components/brand/brand-mark";

/**
 * The brand mark of the site. No official Poulet Express artwork file exists yet: the text-logo mark built from the
 * brand config (brand-mark.ts) is used until the owner supplies it. To switch, set LOGO_SRC to the new file in
 * /public/brand and render it in place of the mark.
 */

export type PPPLogoVariant = "header" | "footer" | "appIcon" | "promo" | "account";

const MARK_BOX: Record<PPPLogoVariant, string> = {
  header: "h-9 w-9 sm:h-10 sm:w-10",
  footer: "h-12 w-12",
  appIcon: "h-8 w-8",
  promo: "h-24 w-24 sm:h-32 sm:w-32",
  account: "h-14 w-14",
};

export function PPPLogo({
  variant = "header",
  className = "",
  withWordmark = true,
}: {
  variant?: PPPLogoVariant;
  className?: string;
  withWordmark?: boolean;
}) {
  const brand = useBrand();
  return (
    <span className="flex items-center gap-2">
      <span
        className={`block shrink-0 [&>svg]:h-full [&>svg]:w-full ${MARK_BOX[variant]} ${className}`}
        // Built from the brand config only (no user input).
        dangerouslySetInnerHTML={{ __html: brandMarkSvg(brand) }}
      />
      {withWordmark && (
        <span className="font-display text-lg uppercase leading-none tracking-wide">
          {brand.name}
        </span>
      )}
    </span>
  );
}
