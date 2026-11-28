import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead } from "@/components/portal/shared";
export const Route = createFileRoute("/eventos")({
  head: () => pageHead("Eventos", "Información turística del Partido de La Costa."),
  beforeLoad: () => {
    throw redirect({ to: "/agenda", statusCode: 301 });
  },
});
