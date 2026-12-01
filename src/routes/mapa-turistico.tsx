import { createFileRoute } from "@tanstack/react-router";
import { MapPage } from "@/components/portal/pages";
import { pageHead } from "@/components/portal/shared";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/mapa-turistico")({
  validateSearch: (search: Record<string, unknown>): {
    q?: string; localidad?: string; categorias?: string; seleccionado?: string; punto?: string;
  } => ({
    q: typeof search["q"] === "string" ? search["q"] : "",
    localidad: typeof search["localidad"] === "string" ? search["localidad"] : "Todas",
    categorias: typeof search["categorias"] === "string" ? search["categorias"] : "",
    seleccionado: typeof search["seleccionado"] === "string" ? search["seleccionado"] : typeof search["punto"] === "string" ? search["punto"] : "",
  }),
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
