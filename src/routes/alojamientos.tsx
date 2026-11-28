import { createFileRoute } from "@tanstack/react-router";
import { DirectoryPage } from "@/components/portal/pages";
import { pageHead } from "@/components/portal/shared";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/alojamientos")({
  head: () =>
    pageHead(
      "Alojamientos en La Costa",
      "Encontrá tu lugar para descansar en el Partido de La Costa.",
      images["east"],
    ),
  component: Page,
});
function Page() {
  return <DirectoryPage kind="alojamientos" />;
}
