import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/portal/pages";
import { pageHead } from "@/components/portal/shared";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/localidades")({
  head: () =>
    pageHead(
      "Descubrí las localidades",
      "14 localidades para descubrir en el Partido de La Costa.",
      images["coast"],
    ),
  component: Page,
});
function Page() {
  return <CollectionPage kind="localities" />;
}
