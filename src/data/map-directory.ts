import { establishments, type Establishment } from "./establishments";
import { googlePlaces, type GooglePlace } from "./google-places.generated";
import { verifiedMapPoints } from "./map-points";
import { normalize, type TourismItem } from "./tourism";

export function activeGooglePlace(place: GooglePlace | undefined, now = Date.now()) {
  if (!place) return undefined;
  const age = now - Date.parse(place.checkedAt);
  return Number.isFinite(age) && age >= 0 && age < 30 * 24 * 60 * 60 * 1000 &&
    Number.isFinite(place.lat) && Number.isFinite(place.lng)
    ? place : undefined;
}

export function businessMapPoint(item: Establishment, place: GooglePlace | undefined): TourismItem | undefined {
  if (!place) return undefined;
  return {
    name: item.name, slug: item.slug, category: item.category,
    locality: item.locality, address: item.address, image: item.image,
    description: item.description, latitude: place.lat, longitude: place.lng,
    url: "/establecimientos/" + item.slug, source: item.source,
  };
}

export const directoryMapPoints = establishments.flatMap((item) => {
  const point = businessMapPoint(item, activeGooglePlace(googlePlaces[item.slug]));
  return point ? [point] : [];
});
export const allMapPoints = [...verifiedMapPoints, ...directoryMapPoints];
export const availableMapCategories = [...new Set([
  ...verifiedMapPoints.map((p) => p.category), ...establishments.map((p) => p.category),
])];

export function filterMapPoints(points: TourismItem[], locality: string, categories: string[], query: string) {
  return points.filter((p) =>
    (locality === "Todas" || p.locality === locality || (p.category === "Localidades" && p.name === locality)) &&
    categories.includes(p.category) &&
    normalize([p.name, p.locality, p.address].join(" ")).includes(normalize(query)),
  );
}

export const googleMapsPlaceUrl = (id: string) =>
  "https://www.google.com/maps/search/?api=1&query=place&query_place_id=" + encodeURIComponent(id);