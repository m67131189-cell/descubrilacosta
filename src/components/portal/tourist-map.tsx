import { useEffect, useRef } from "react";
import L from "leaflet";
import { type TourismItem } from "@/data/tourism";
import { directionsUrl } from "@/data/establishments";
export default function TouristMap({
  points,
  selected,
}: {
  points: TourismItem[];
  selected: string | null;
}) {
  const host = useRef<HTMLDivElement>(null);
  const map = useRef<L.Map | null>(null);
  const layer = useRef<L.LayerGroup | null>(null);
  const markers = useRef(new Map<string, L.Marker>());
  useEffect(() => {
    if (!host.current) return;
    const instance = L.map(host.current, { scrollWheelZoom: false }).setView([-36.63, -56.76], 10);
    instance.attributionControl.setPrefix(false);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
      maxZoom: 19,
    }).addTo(instance);
    map.current = instance;
    layer.current = L.layerGroup().addTo(instance);
    const observer = new ResizeObserver(() => instance.invalidateSize());
    observer.observe(host.current);
    return () => {
      observer.disconnect();
      instance.remove();
      map.current = null;
    };
  }, []);
  useEffect(() => {
    layer.current?.clearLayers();
    markers.current.clear();
    for (const point of points) {
      if (point.latitude === undefined || point.longitude === undefined || !layer.current) continue;
      const marker = L.marker([point.latitude, point.longitude], {
        icon: L.divIcon({
          className: "",
          html: '<div class="map-marker"></div>',
          iconSize: [22, 22],
          iconAnchor: [11, 11],
        }),
      }).addTo(layer.current);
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
      popup.append(title);
      const description = document.createElement("p");
      description.textContent = point.description;
      popup.append(description);
      const info = document.createElement("p");
      info.textContent = [point.category, point.address ?? point.locality]
        .filter(Boolean)
        .join(" · ");
      popup.append(info);
      if (point.category === "Localidades") {
        const note = document.createElement("p");
        note.textContent = "Referencia geográfica de la localidad, no un acceso específico.";
        popup.append(note);
      }
      const detail = document.createElement("a");
      detail.href =
        point.category === "Localidades"
          ? "/localidades/" + point.slug
          : point.slug === "vivero-cosme-argerich"
            ? (point.source ?? "/que-hacer")
            : "/atractivos/" + point.slug;
      detail.textContent = "Conocer más →";
      popup.append(detail);
      const directions = document.createElement("a");
      directions.href =
        point.category === "Localidades"
          ? directionsUrl("", point.name)
          : "https://www.google.com/maps/dir/?api=1&destination=" +
            point.latitude +
            "," +
            point.longitude;
      directions.target = "_blank";
      directions.rel = "noreferrer";
      directions.textContent = "Cómo llegar ↗";
      popup.append(directions);
      marker.bindPopup(popup);
      markers.current.set(point.slug, marker);
    }
  }, [points]);
  useEffect(() => {
    if (!selected) return;
    const marker = markers.current.get(selected);
    if (marker && map.current) {
      map.current.setView(marker.getLatLng(), 13);
      marker.openPopup();
    }
  }, [selected, points]);
  return <div ref={host} className="map-canvas" aria-label="Mapa interactivo de La Costa" />;
}
