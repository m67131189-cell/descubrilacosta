import { createFileRoute } from "@tanstack/react-router";
import { CollectionPage } from "@/components/portal/pages";
import { pageHead } from "@/components/portal/shared";
import { images } from "@/data/tourism";
export const Route = createFileRoute("/que-hacer")({
  head: () =>
    pageHead(
      "Qué hacer en La Costa",
      "Muelles, bosques y atractivos imperdibles del Partido de La Costa.",
      images["coast"],
    ),
  component: Page,
});
function Page() {
  return <CollectionPage kind="attractions" />;
}
