export const googlePlacesCheckedAt = "";
export type GooglePlace = { id: string; name: string; address: string; lat: number; lng: number; rating?: number; reviews?: number; uri: string };
export const googlePlaces: Record<string, GooglePlace> = {};
