import { createFileRoute } from "@tanstack/react-router";
import { DiscoverPage } from "@/components/portal/pages";
import { pageHead } from "@/components/portal/shared";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/descubri-la-costa")({
  head: () =>
    pageHead(
      "Descubrí nuestro destino",
      "96 kilómetros de costa para disfrutar todo el año.",
      images["carabela"],
    ),
  component: Page,
});
function Page() {
  return <DiscoverPage />;
}
