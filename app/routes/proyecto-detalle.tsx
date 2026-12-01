import type { Route } from "./+types/proyecto-detalle";
import { ProyectoDetalle } from "~/proyecto-detalle/componentes/ProyectoDetalle";
import { fetchApi, type Proyecto } from "~/lib/api";

export async function loader({ params }: Route.LoaderArgs) {
  const proyectos = await fetchApi<Proyecto[]>("/proyectos");
  const proyecto = proyectos.find((item) => item.slug === params.slug);

  if (!proyecto) {
    throw new Response("Proyecto no encontrado", { status: 404 });
  }

  return { proyecto };
}

export function meta({ loaderData }: Route.MetaArgs) {
  return [
    { title: `${loaderData?.proyecto.titulo || "Proyecto"} | Empresa Corporativa` },
    {
      name: "description",
      content:
        loaderData?.proyecto.resumen ||
        "Conoce los detalles de este proyecto.",
    },
  ];
}

export default function ProyectoDetallePage({
  loaderData,
}: Route.ComponentProps) {
  return <ProyectoDetalle proyecto={loaderData.proyecto} />;
}
