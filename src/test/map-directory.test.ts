import { describe, expect, it } from "vitest";
import { activeGooglePlace, businessMapPoint, filterMapPoints } from "@/data/map-directory";
import { establishments } from "@/data/establishments";

describe("Directory map verification", () => {
  const place = { id: "fixture-only", lat: -36.36, lng: -56.72, checkedAt: "2026-12-01T00:00:00Z" };
  const points = [
    { name: "Local en San Bernardo", slug: "fixture-a", image: "", description: "", category: "Restaurantes", locality: "San Bernardo del Tuyú" },
    { name: "Local en Santa Teresita", slug: "fixture-b", image: "", description: "", category: "Restaurantes", locality: "Santa Teresita" },
  ];
  it("shows only San Bernardo establishments when that locality is selected", () => {
    expect(filterMapPoints(points, "San Bernardo del Tuyú", ["Restaurantes"], "").map(p => p.slug)).toEqual(["fixture-a"]);
  });
  it("restores all localities when the locality filter is removed", () => {
    expect(filterMapPoints(points, "Todas", ["Restaurantes"], "")).toHaveLength(2);
  });
  it("never substitutes a locality centre for a business without verified coordinates", () => {
    const item = establishments.find(p => p.slug === "costanera-mar");
    if (!item) throw new Error("Missing official hotel");
    expect(businessMapPoint(item, undefined)).toBeUndefined();
    expect(businessMapPoint(item, place)?.address).toBe("Av. Costanera Nº 2429");
  });
  it("expires Google coordinates at 30 consecutive days", () => {
    expect(activeGooglePlace(place, Date.parse("2026-12-30T23:59:59Z"))).toEqual(place);
    expect(activeGooglePlace(place, Date.parse("2026-12-31T00:00:00Z"))).toBeUndefined();
  });
});