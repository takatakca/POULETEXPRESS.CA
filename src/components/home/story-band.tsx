import { Link } from "@tanstack/react-router";
import { ArrowUpRight, MapPin } from "lucide-react";
import storefront from "@/assets/storefront-night.jpg";
import { usePPP } from "@/context/ppp-store";
import { Reveal } from "@/components/motion/reveal";
import { restaurantLocations } from "@/config/locations";
import { buildStoryTimeline, type StoryStatus } from "./story-timeline";

const timeline = buildStoryTimeline(restaurantLocations);

const dotClass: Record<StoryStatus, string> = {
  past: "bg-muted-foreground/50",
  present: "bg-primary",
  next: "border border-border bg-transparent",
  paused: "border border-muted-foreground bg-muted-foreground/20",
};

/**
 * Homepage brand band: the two real kitchens, no invented history or dates.
 */
export function StoryBand() {
  const { t } = usePPP();

  return (
    <section className="relative isolate overflow-hidden border-y border-border">
      <img
        src={storefront}
        alt=""
        loading="lazy"
        className="absolute inset-0 h-full w-full object-cover opacity-[0.14]"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-background via-background/95 to-background" />
      <div className="relative mx-auto max-w-[80rem] px-3 py-12 sm:px-6 lg:py-16">
        <Reveal className="max-w-2xl">
          <p className="font-display text-[0.6rem] uppercase tracking-[0.35em] text-accent">
            {t("The Poulet Express story", "L'histoire de Poulet Express")}
          </p>
          <h2 className="mt-2 font-display text-4xl uppercase leading-[0.88] sm:text-6xl">
            {t("Two kitchens,", "Deux cuisines,")}
            <br />
            <span className="text-flame">{t("one chicken menu", "un seul menu poulet")}</span>
          </h2>
          <p className="mt-3 max-w-xl text-sm text-muted-foreground">
            {t(
              "Poulet Express serves Montréal from two kitchens: NDG and Saint-Léonard. Open every day, 11 a.m. to 11 p.m.",
              "Poulet Express sert Montréal depuis deux cuisines : NDG et Saint-Léonard. Ouvert tous les jours, de 11 h à 23 h.",
            )}
          </p>
          <Link
            to="/about"
            className="cta-motion mt-4 inline-flex items-center gap-2 border border-border px-5 py-3 font-display text-sm uppercase tracking-widest transition-colors hover:border-primary focus-ppp"
          >
            {t("Read our story", "Lire notre histoire")}
            <ArrowUpRight className="cta-arrow h-4 w-4" />
          </Link>
        </Reveal>

        <Reveal delay={100} className="mt-10 overflow-x-auto">
          <ol className="flex min-w-max items-start gap-0">
            {timeline.map((s, i) => (
              <li key={`${s.place.en}-${i}`} className="flex items-start">
                <div className="flex w-36 flex-col items-start gap-2 sm:w-44">
                  <span
                    className={`h-3 w-3 shrink-0 rounded-full ${dotClass[s.status]}`}
                    aria-hidden
                  />
                  <span className="flex items-center gap-1 font-display text-base uppercase leading-tight sm:text-lg">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-primary" />
                    {t(s.place.en, s.place.fr)}
                  </span>
                  <span className="text-[0.65rem] uppercase tracking-widest text-muted-foreground">
                    {t(s.note.en, s.note.fr)}
                  </span>
                </div>
                {i < timeline.length - 1 && (
                  <span aria-hidden className="mt-1.5 h-px w-8 shrink-0 bg-border sm:w-14" />
                )}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
