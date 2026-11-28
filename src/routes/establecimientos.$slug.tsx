import { createFileRoute, notFound } from "@tanstack/react-router";
import { EstablishmentPage } from "@/components/portal/pages";
import { pageHead } from "@/components/portal/shared";
import { establishments } from "@/data/establishments";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/establecimientos/$slug")({
  loader: ({ params }) => {
    const item = establishments.find((x) => x.slug === params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(
          loaderData.name,
          loaderData.description,
          loaderData.directory === "gastronomia" ? images.food : images.coast,
        )
      : pageHead(
          "Establecimiento no encontrado",
          "El establecimiento solicitado no está disponible.",
        ),
  component: Page,
});
function Page() {
  return <EstablishmentPage item={Route.useLoaderData()} />;
}
