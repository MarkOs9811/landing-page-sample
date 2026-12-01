import type { Route } from "./+types/servicios";
import { ServiciosLanding } from "~/servicios/componentes/ServiciosLanding";
import { fetchApi, type Servicio } from "~/lib/api";

export function meta() {
  return [
    { title: "Servicios | Empresa Corporativa" },
    {
      name: "description",
      content: "Conoce nuestras capacidades y soluciones para proyectos.",
    },
  ];
}

export async function loader() {
  const servicios = await fetchApi<Servicio[]>("/servicios");
  return { servicios };
}

export default function ServiciosPage({ loaderData }: Route.ComponentProps) {
  return <ServiciosLanding servicios={loaderData.servicios} />;
}
