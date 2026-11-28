import { createFileRoute, notFound } from "@tanstack/react-router";
import { DetailPage } from "@/components/portal/pages";
import { pageHead } from "@/components/portal/shared";
import { attractions } from "@/data/tourism";
export const Route = createFileRoute("/atractivos/$slug")({
  loader: ({ params }) => {
    const item = attractions.find((x) => x.slug === params.slug);
    if (!item) throw notFound();
    return item;
  },
  head: ({ loaderData }) =>
    loaderData
      ? pageHead(loaderData.name, loaderData.description, loaderData.image)
      : pageHead("Lugar no encontrado", "El lugar solicitado no está disponible."),
  component: Page,
});
function Page() {
  const item = Route.useLoaderData();
  return <DetailPage item={item} />;
}
