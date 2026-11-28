import { createFileRoute } from "@tanstack/react-router";
import { ContactPage } from "@/components/portal/pages";
import { pageHead } from "@/components/portal/shared";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/contacto")({
  head: () =>
    pageHead(
      "Atención al turista",
      "Oficinas de información turística y contactos oficiales de La Costa.",
      images["lucila"],
    ),
  component: Page,
});
function Page() {
  return <ContactPage />;
}
