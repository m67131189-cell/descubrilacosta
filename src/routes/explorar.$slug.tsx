import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead } from "@/components/portal/shared";
export const Route = createFileRoute("/explorar/$slug")({
  head: () => pageHead("Explorá La Costa", "Experiencias turísticas del Partido de La Costa."),
  beforeLoad: ({ params }) => {
    throw redirect({
      to: "/experiencias/$slug",
      params: {
        slug: params.slug === "actividades-recreativas" ? "actividades-familiares" : params.slug,
      },
      statusCode: 301,
    });
  },
});
