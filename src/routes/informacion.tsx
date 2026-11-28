import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead } from "@/components/portal/shared";
export const Route = createFileRoute("/informacion")({
  head: () => pageHead("Informacion", "Información turística del Partido de La Costa."),
  beforeLoad: () => {
    throw redirect({ to: "/descubri-la-costa", statusCode: 301 });
  },
});
