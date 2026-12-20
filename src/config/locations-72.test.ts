import { describe, expect, it } from "vitest";
import { confirmedLocations72, locations72, pendingLocations72 } from "./locations-72";

describe("locations-72", () => {
  it("holds exactly 72 locations: 67 confirmed, 5 pending", () => {
    expect(locations72).toHaveLength(72);
    expect(confirmedLocations72).toHaveLength(67);
    expect(pendingLocations72).toHaveLength(5);
    expect(new Set(locations72.map((l) => l.id)).size).toBe(72);
  });

  it("every confirmed location has a displayable address", () => {
    for (const l of confirmedLocations72) {
      expect(l.address, l.name).toBeTruthy();
      expect(l.city, l.name).toBeTruthy();
      expect(l.postal_code, l.name).toBeTruthy();
    }
  });

  it("pending locations publish no address (à venir)", () => {
    for (const l of pendingLocations72) {
      expect(l.address, l.name).toBeNull();
      expect(l.postal_code, l.name).toBeNull();
    }
  });
});
