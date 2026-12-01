import type { Route } from "./+types/proyectos";
import { ProyectosLanding } from "~/proyectos/componentes/ProyectosLanding";
import { fetchApi, type Proyecto } from "~/lib/api";

export function meta() {
  return [
    { title: "Proyectos | Empresa Corporativa" },
    {
      name: "description",
      content: "Conoce nuestros proyectos y experiencia en terreno.",
    },
  ];
}

export async function loader() {
  const proyectos = await fetchApi<Proyecto[]>("/proyectos");
  return { proyectos };
}

export default function ProyectosPage({ loaderData }: Route.ComponentProps) {
  return <ProyectosLanding proyectos={loaderData.proyectos} />;
}
