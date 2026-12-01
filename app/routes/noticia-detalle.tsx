import type { Route } from "./+types/noticia-detalle";
import { NoticiaDetalle } from "~/noticia-detalle/componentes/NoticiaDetalle";
import { fetchApi, type Noticia } from "~/lib/api";

export async function loader({ params }: Route.LoaderArgs) {
  const noticias = await fetchApi<Noticia[]>("/noticias");
  const noticia = noticias.find((item) => item.slug === params.slug);

  if (!noticia) {
    throw new Response("Noticia no encontrada", { status: 404 });
  }

  return { noticia };
}

export function meta({ loaderData }: Route.MetaArgs) {
  return [
    { title: `${loaderData?.noticia.titulo || "Noticia"} | Empresa Corporativa` },
    {
      name: "description",
      content:
        loaderData?.noticia.resumen ||
        "Lee las novedades de nuestra empresa.",
    },
  ];
}

export default function NoticiaDetallePage({
  loaderData,
}: Route.ComponentProps) {
  return <NoticiaDetalle noticia={loaderData.noticia} />;
}
