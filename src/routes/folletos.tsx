import { createFileRoute } from "@tanstack/react-router";
import { BrochuresPage } from "@/components/portal/pages";
import { pageHead } from "@/components/portal/shared";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/folletos")({
  head: () =>
    pageHead(
      "Mapas y folletos de La Costa",
      "Guías y mapas oficiales para organizar tu recorrido.",
      images["carabela"],
    ),
  component: Page,
});
function Page() {
  return <BrochuresPage />;
}
