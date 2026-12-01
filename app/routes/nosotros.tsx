import type { Route } from "./+types/nosotros";
import { NosotrosLanding } from "~/nosotros/componentes/NosotrosLanding";
import { fetchApi, type ConfiguracionSitio } from "~/lib/api";

export function meta({ loaderData }: Route.MetaArgs) {
  const cfg = loaderData?.config;
  const empresa = cfg?.nombre_empresa || "Empresa Corporativa";
  const tituloBase = cfg?.nosotros_titulo || "Nosotros";

  return [
    {
      title: cfg?.seo_titulo
        ? `${tituloBase} | ${cfg.seo_titulo}`
        : `${tituloBase} | ${empresa}`,
    },
    {
      name: "description",
      content:
        cfg?.seo_descripcion ||
        "Conoce nuestro equipo, misión, visión y forma de trabajar.",
    },
  ];
}

export async function loader() {
  const config = await fetchApi<ConfiguracionSitio | null>(
    "/configuracion",
  ).catch(() => null);
  return { config };
}

export default function NosotrosPage({ loaderData }: Route.ComponentProps) {
  return <NosotrosLanding config={loaderData?.config ?? null} />;
}
