import type { Route } from "./+types/home";
import {
  fetchApi,
  type Certificacion,
  type ConfiguracionSitio,
  type Noticia,
  type Proyecto,
  type Servicio,
} from "~/lib/api";
import { HomeLanding } from "~/home/componentes/HomeLanding";

export function meta({ loaderData }: Route.MetaArgs) {
  const titulo =
    loaderData?.config?.seo_titulo ||
    loaderData?.config?.nombre_empresa ||
    "Inicio | Empresa Corporativa";
  const descripcion =
    loaderData?.config?.seo_descripcion ||
    loaderData?.config?.hero_subtitulo ||
    "Soluciones corporativas y ejecución de proyectos.";

  return [{ title: titulo }, { name: "description", content: descripcion }];
}

export async function loader() {
  const [config, servicios, proyectos, noticias, certificaciones] =
    await Promise.all([
      fetchApi<ConfiguracionSitio | null>("/configuracion").catch(() => null),
      fetchApi<Servicio[]>("/servicios").catch(() => []),
      fetchApi<Proyecto[]>("/proyectos").catch(() => []),
      fetchApi<Noticia[]>("/noticias").catch(() => []),
      fetchApi<Certificacion[]>("/certificaciones").catch(() => []),
    ]);

  const destacados = proyectos.filter((proyecto) => proyecto.destacado);

  return {
    config,
    servicios: servicios.slice(0, 4),
    proyectos: (destacados.length > 0 ? destacados : proyectos).slice(0, 3),
    noticias: noticias.slice(0, 3),
    certificaciones: certificaciones.slice(0, 4),
  };
}

export default function Home({ loaderData }: Route.ComponentProps) {
  return <HomeLanding {...loaderData} />;
}
