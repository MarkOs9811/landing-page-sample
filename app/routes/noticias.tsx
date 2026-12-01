import type { Route } from "./+types/noticias";
import { NoticiasLanding } from "~/noticias/componentes/NoticiasLanding";
import { fetchApi, type Noticia } from "~/lib/api";

export function meta() {
  return [
    { title: "Noticias y novedades | Empresa Corporativa" },
    {
      name: "description",
      content: "Conoce las últimas novedades y noticias de la empresa.",
    },
  ];
}

export async function loader() {
  const noticias = await fetchApi<Noticia[]>("/noticias");
  return { noticias };
}

export default function NoticiasPage({ loaderData }: Route.ComponentProps) {
  return <NoticiasLanding noticias={loaderData.noticias} />;
}
