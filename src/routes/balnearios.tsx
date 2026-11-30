import { createFileRoute } from "@tanstack/react-router";
import { DirectoryPage } from "@/components/portal/pages";
import { pageHead } from "@/components/portal/shared";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/balnearios")({
  head: () =>
    pageHead(
      "Balnearios de La Costa",
      "Balnearios y paradores de cada localidad del Partido de La Costa, según el directorio oficial.",
      images["coast"],
    ),
  component: Page,
});
function Page() {
  return <DirectoryPage kind="balnearios" />;
}
