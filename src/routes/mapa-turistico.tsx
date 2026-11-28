import { createFileRoute } from "@tanstack/react-router";
import { MapPage } from "@/components/portal/pages";
import { pageHead } from "@/components/portal/shared";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/mapa-turistico")({
  head: () =>
    pageHead(
      "Mapa turístico de La Costa",
      "Explorá localidades y atractivos con ubicaciones verificadas.",
      images["santa-muelle"],
    ),
  component: Page,
});
function Page() {
  return <MapPage />;
}
