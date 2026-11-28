import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead } from "@/components/portal/shared";
export const Route = createFileRoute("/servicios")({
  head: () => pageHead("Servicios", "Información turística del Partido de La Costa."),
  beforeLoad: () => {
    throw redirect({ to: "/comercios-y-servicios", statusCode: 301 });
  },
});
