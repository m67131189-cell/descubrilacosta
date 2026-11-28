import { createFileRoute } from "@tanstack/react-router";
import { TravelPage } from "@/components/portal/pages";
import { pageHead } from "@/components/portal/shared";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/planifica-tu-viaje")({
  head: () =>
    pageHead(
      "Planificá tu viaje a La Costa",
      "Cómo llegar, mapas, servicios y recomendaciones para disfrutar tu viaje.",
      images["camino"],
    ),
  component: Page,
});
function Page() {
  return <TravelPage />;
}
