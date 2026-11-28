import { createFileRoute } from "@tanstack/react-router";
import { DirectoryPage } from "@/components/portal/pages";
import { pageHead } from "@/components/portal/shared";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/gastronomia")({
  head: () =>
    pageHead(
      "Gastronomía de La Costa",
      "Sabores para disfrutar frente al mar. Restaurantes y propuestas gastronómicas.",
      images["food"],
    ),
  component: Page,
});
function Page() {
  return <DirectoryPage kind="gastronomia" />;
}
