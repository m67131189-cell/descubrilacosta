import { createFileRoute, redirect } from "@tanstack/react-router";
import { pageHead } from "@/components/portal/shared";
export const Route = createFileRoute("/balnearios")({
  head: () => pageHead("Balnearios", "Información turística del Partido de La Costa."),
  beforeLoad: () => {
    throw redirect({ to: "/que-hacer", statusCode: 301 });
  },
});
