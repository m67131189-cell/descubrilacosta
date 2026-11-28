import { createFileRoute } from "@tanstack/react-router";
import { DirectoryPage } from "@/components/portal/pages";
import { pageHead } from "@/components/portal/shared";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/comercios-y-servicios")({
  head: () =>
    pageHead(
      "Comercios y servicios",
      "Conocé los negocios y los prestadores de nuestra comunidad.",
      images["lucila"],
    ),
  component: Page,
});
function Page() {
  return <DirectoryPage kind="comercios-y-servicios" />;
}
