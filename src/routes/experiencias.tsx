import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/portal/pages";
import { pageHead } from "@/components/portal/shared";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/experiencias")({
  head: () =>
    pageHead(
      "Experiencias frente al mar",
      "Encontrá tu manera de vivir La Costa. Naturaleza, cultura y aventuras.",
      images["east"],
    ),
  component: Page,
});
function Page() {
  return <CollectionPage kind="experiences" />;
}
