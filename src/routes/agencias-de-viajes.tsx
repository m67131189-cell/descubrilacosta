import { createFileRoute } from "@tanstack/react-router";
import { DirectoryPage } from "@/components/portal/pages";
import { pageHead } from "@/components/portal/shared";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/agencias-de-viajes")({
  head: () =>
    pageHead(
      "Agencias de viajes de La Costa",
      "Agencias y empresas de viajes y turismo registradas en el Partido de La Costa.",
      images["camino"],
    ),
  component: Page,
});
function Page() {
  return <DirectoryPage kind="agencias" />;
}
