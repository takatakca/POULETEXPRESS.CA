import type { LocationLifecycle, RestaurantLocation } from "@/config/locations";

export type StoryStatus = "past" | "present" | "next" | "paused";

export interface StoryMilestone {
  status: StoryStatus;
  place: { en: string; fr: string };
  note: { en: string; fr: string };
}

const storyPlaces = [
  { id: "loc-ndg-somerled", place: { en: "NDG", fr: "NDG" } },
  { id: "loc-saint-leonard", place: { en: "Saint-Léonard", fr: "Saint-Léonard" } },
] as const;

const lifecycleCopy: Record<
  LocationLifecycle,
  { status: StoryStatus; note: StoryMilestone["note"] }
> = {
  open: { status: "present", note: { en: "Open now", fr: "Ouvert" } },
  temporarily_closed: {
    status: "paused",
    note: { en: "Temporarily closed", fr: "Fermé temporairement" },
  },
  closed: { status: "past", note: { en: "Closed", fr: "Fermé" } },
  coming_soon: { status: "next", note: { en: "Coming soon", fr: "Bientôt" } },
};

/**
 * The franchise story is historical, but its operational labels must always
 * agree with the single source of truth for store lifecycle status.
 */
export function buildStoryTimeline(
  locations: readonly Pick<RestaurantLocation, "id" | "lifecycleStatus">[],
): StoryMilestone[] {
  return storyPlaces.map(({ id, place }) => {
    const location = locations.find((entry) => entry.id === id);
    if (!location) throw new Error(`Missing Poulet Express story location: ${id}`);

    const current = lifecycleCopy[location.lifecycleStatus];
    let note = current.note;
    if (id === "loc-ndg-somerled" && location.lifecycleStatus === "open") {
      note = { en: "Open now · pickup and delivery", fr: "Ouvert · cueillette et livraison" };
    }

    return { status: current.status, place, note };
  });
}
