import { createFileRoute } from "@tanstack/react-router";
import { AgendaPage } from "@/components/portal/agenda";
import { pageHead } from "@/components/portal/shared";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/agenda")({
  head: () =>
    pageHead(
      "Agenda de La Costa",
      "Consultá eventos y programación oficial del Partido de La Costa.",
      images["santa-muelle"],
    ),
  component: Page,
});
function Page() {
  return <AgendaPage />;
}
