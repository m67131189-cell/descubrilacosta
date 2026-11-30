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

const CATEGORY_COLORS: Record<string, string> = {
  Localidades: "#1f5a70",
  "Playas y balnearios": "#e0a030",
  "Atractivos turísticos": "#c2573a",
  "Cultura y museos": "#6b4c9a",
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
    strokeColor: "#ffffff",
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
    point.category === "Localidades"
      ? "/localidades/" + point.slug
      : point.slug === "vivero-cosme-argerich"
        ? (point.source ?? "/que-hacer")
        : "/atractivos/" + point.slug;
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
    };
  }, []);

  useEffect(() => {
    if (!ready || !map.current || !clusterer.current) return;
    clusterer.current.clearMarkers();
    markers.current.forEach((m) => m.setMap(null));
    markers.current.clear();
    const list: google.maps.Marker[] = [];
    for (const point of points) {
      if (point.latitude === undefined || point.longitude === undefined) continue;
      const marker = new google.maps.Marker({
        position: { lat: point.latitude, lng: point.longitude },
        title: point.name,
        icon: markerIcon(CATEGORY_COLORS[point.category] ?? "#1f5a70"),
      });
      marker.addListener("click", () => {
        info.current?.setContent(popupContent(point));
        info.current?.open({ map: map.current, anchor: marker });
      });
      markers.current.set(point.slug, marker);
      list.push(marker);
    }
    clusterer.current.addMarkers(list);
  }, [points, ready]);

  useEffect(() => {
    if (!ready || !selected) return;
    const marker = markers.current.get(selected);
    if (marker && map.current) {
      map.current.setZoom(14);
      map.current.panTo(marker.getPosition()!);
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
      <ul className="map-legend absolute left-3 bottom-8 bg-white/95 rounded-md shadow-sm px-3 py-2 text-xs space-y-1">
        {Object.entries(CATEGORY_COLORS).map(([name, color]) => (
          <li key={name} className="flex items-center gap-2">
            <span className="inline-block size-3 rounded-full border-2 border-white" style={{ background: color }} />
            {name}
          </li>
        ))}
      </ul>
    </div>
  );
}
