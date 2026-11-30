import { createFileRoute, notFound } from "@tanstack/react-router";
import { GuideDetail } from "@/components/portal/agenda";
import { pageHead } from "@/components/portal/shared";
import { guideItems } from "@/data/summer-guide";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/agenda_/$slug")({
  loader: ({params}) => {const item = guideItems.find((x) => x.slug === params.slug); if(!item) throw notFound(); return item;},
  head: ({loaderData}) => loaderData ? pageHead(loaderData.name, `${loaderData.dateLabel ?? loaderData.sourceSection}${loaderData.year ? " · " + loaderData.year : ""}. ${loaderData.locality ?? "Localidad pendiente"}. Guía de Verano de La Costa.`, images["santa-muelle"]) : pageHead("Propuesta no encontrada", "La propuesta de la agenda de La Costa no está disponible."),
  component: Page,
});
function Page() {return <GuideDetail item={Route.useLoaderData()}/>;}
