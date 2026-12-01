import { useEffect, useRef, useState } from "react";
import { MarkerClusterer } from "@googlemaps/markerclusterer";
import { type TourismItem } from "@/data/tourism";
import { directionsUrl } from "@/data/establishments";

declare global {
  interface Window {
    __initLaCostaMap?: () => void;
    google?: typeof google;
  }
}

const CATEGORY_TOKENS: Record<string, string> = {
  Localidades: "primary",
  "Playas y balnearios": "map-beach",
  Balnearios: "map-beach",
  "Atractivos turísticos": "map-attraction",
  "Cultura y museos": "map-culture",
  Restaurantes: "map-attraction",
  Cafeterías: "map-attraction",
  Hoteles: "primary",
  Campings: "nature",
  "Agencias de viajes": "map-culture",
};

let loader: Promise<void> | null = null;
function loadGoogleMaps(): Promise<void> {
  if (window.google?.maps) return Promise.resolve();
  if (loader) return loader;
  const key = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_BROWSER_KEY"];
  const channel = import.meta.env["VITE_LOVABLE_CONNECTOR_GOOGLE_MAPS_TRACKING_ID"] ?? "";
  if (!key) return Promise.reject(new Error("missing-key"));
  loader = new Promise((resolve, reject) => {
    window.__initLaCostaMap = () => resolve();
    const script = document.createElement("script");
    script.src = `https://maps.googleapis.com/maps/api/js?key=${key}&loading=async&callback=__initLaCostaMap&language=es&region=AR&channel=${channel}`;
    script.async = true;
    script.onerror = () => {
      loader = null;
      reject(new Error("load-failed"));
    };
    document.head.append(script);
  });
  return loader;
}

function markerIcon(color: string): google.maps.Symbol {
  return {
    path: google.maps.SymbolPath.CIRCLE,
    scale: 9,
    fillColor: color,
    fillOpacity: 1,
    strokeColor: getComputedStyle(document.documentElement).getPropertyValue("--inverse").trim(),
    strokeWeight: 3,
  };
}

function popupContent(point: TourismItem) {
  const popup = document.createElement("div");
  popup.className = "map-popup";
  if (point.image) {
    const image = document.createElement("img");
    image.src = point.image;
    image.alt = point.name;
    popup.append(image);
  }
  const title = document.createElement("h3");
  title.textContent = point.name;
  const description = document.createElement("p");
  description.textContent = point.description;
  const info = document.createElement("p");
  info.textContent = [point.category, point.address ?? point.locality].filter(Boolean).join(" · ");
  popup.append(title, description, info);
  const detail = document.createElement("a");
  detail.href =
    point.url ?? (point.category === "Localidades"
      ? "/localidades/" + point.slug
      : point.slug === "vivero-cosme-argerich"
        ? (point.source ?? "/que-hacer")
        : "/atractivos/" + point.slug);
  detail.textContent = "Conocer más →";
  popup.append(detail);
  const open = document.createElement("a");
  open.href =
    point.category === "Localidades"
      ? "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(point.name + ", Partido de La Costa")
      : `https://www.google.com/maps/search/?api=1&query=${point.latitude},${point.longitude}`;
  open.target = "_blank";
  open.rel = "noreferrer";
  open.textContent = "Abrir en Google Maps ↗";
  popup.append(open);
  const directions = document.createElement("a");
  directions.href =
    point.category === "Localidades"
      ? directionsUrl("", point.name)
      : `https://www.google.com/maps/dir/?api=1&destination=${point.latitude},${point.longitude}`;
  directions.target = "_blank";
  directions.rel = "noreferrer";
  directions.textContent = "Cómo llegar ↗";
  popup.append(directions);
  return popup;
}

export default function TouristMap({ points, selected }: { points: TourismItem[]; selected: string | null }) {
  const host = useRef<HTMLDivElement>(null);
  const map = useRef<google.maps.Map | null>(null);
  const info = useRef<google.maps.InfoWindow | null>(null);
  const clusterer = useRef<MarkerClusterer | null>(null);
  const markers = useRef(new Map<string, google.maps.Marker>());
  const [ready, setReady] = useState(false);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    loadGoogleMaps()
      .then(() => {
        if (cancelled || !host.current) return;
        map.current = new google.maps.Map(host.current, {
          center: { lat: -36.63, lng: -56.76 },
          zoom: 10,
          mapTypeControl: true,
          mapTypeControlOptions: { mapTypeIds: ["roadmap", "hybrid"] },
          streetViewControl: false,
          clickableIcons: false,
          gestureHandling: "cooperative",
          styles: [{ featureType: "poi", stylers: [{ visibility: "off" }] }],
        });
        info.current = new google.maps.InfoWindow();
        clusterer.current = new MarkerClusterer({ map: map.current });
        setReady(true);
      })
      .catch(() => !cancelled && setError(true));
    return () => {
      cancelled = true;
      clusterer.current?.clearMarkers();
      clusterer.current?.setMap(null);
      info.current?.close();
      markers.current.forEach((marker) => {
        google.maps.event.clearInstanceListeners(marker);
        marker.setMap(null);
      });
      markers.current.clear();
    };
  }, []);

  useEffect(() => {
    if (!ready || !map.current || !clusterer.current) return;
    info.current?.close();
    clusterer.current.clearMarkers();
    markers.current.forEach((m) => {
      google.maps.event.clearInstanceListeners(m);
      m.setMap(null);
    });
    markers.current.clear();
    const list: google.maps.Marker[] = [];
    for (const point of points) {
      if (point.latitude === undefined || point.longitude === undefined) continue;
      const marker = new google.maps.Marker({
        position: { lat: point.latitude, lng: point.longitude },
        title: point.name,
        icon: markerIcon(getComputedStyle(document.documentElement).getPropertyValue("--" + (CATEGORY_TOKENS[point.category] ?? "primary")).trim()),
      });
      marker.addListener("click", () => {
        info.current?.setContent(popupContent(point));
        info.current?.open({ map: map.current, anchor: marker });
      });
      markers.current.set(point.slug, marker);
      list.push(marker);
    }
    clusterer.current.addMarkers(list);
    const bounds = new google.maps.LatLngBounds();
    list.forEach((marker) => {
      const position = marker.getPosition();
      if (position) bounds.extend(position);
    });
    if (list.length > 1) map.current.fitBounds(bounds, 40);
    else if (list.length === 1) {
      const position = list[0]?.getPosition();
      if (position) {
        map.current.panTo(position);
        map.current.setZoom(13);
      }
    }
  }, [points, ready]);

  useEffect(() => {
    if (!ready || !selected) return;
    const marker = markers.current.get(selected);
    const position = marker?.getPosition();
    if (marker && position && map.current) {
      map.current.setZoom(14);
      map.current.panTo(position);
      google.maps.event.trigger(marker, "click");
    }
  }, [selected, points, ready]);

  if (error)
    return (
      <div className="map-canvas grid place-items-center text-center p-6 text-muted-foreground">
        No pudimos cargar el mapa en este momento. Podés seguir usando la lista de lugares o volver a intentar más tarde.
      </div>
    );
  return (
    <div className="relative">
      <div ref={host} className="map-canvas" aria-label="Mapa interactivo de La Costa" />
      <ul className="map-legend bg-background border-t px-3 py-2 text-xs flex flex-wrap gap-3">
        {[...new Set(points.map((p) => p.category))].map((name) => (
          <li key={name} className="flex items-center gap-2">
            <span className="map-category-dot" data-category={CATEGORY_TOKENS[name] ?? "primary"} />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
