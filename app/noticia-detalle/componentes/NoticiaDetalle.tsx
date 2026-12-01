import { ArrowLeft, CalendarDays } from "lucide-react";
import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { ScrollReveal } from "~/components/ScrollReveal";
import type { Noticia } from "~/lib/api";

interface NoticiaDetalleProps {
  noticia: Noticia;
}

export function NoticiaDetalle({ noticia }: NoticiaDetalleProps) {
  return (
    <article className="bg-white">
      <header className="bg-[#edf1e9]">
        <ScrollReveal className="mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
          <Button
            asChild
            variant="link"
            className="mb-10 h-auto p-0 text-emerald-800"
          >
            <Link to="/noticias">
              <ArrowLeft data-icon="inline-start" />
              Todas las noticias
            </Link>
          </Button>
          {noticia.fecha_publicacion && (
            <p className="mb-5 flex items-center gap-2 text-sm text-[#66736d]">
              <CalendarDays className="size-4 text-emerald-700" />
              {new Date(noticia.fecha_publicacion).toLocaleDateString("es-PE", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
          )}
          <h1 className="text-4xl font-semibold leading-[1.02] tracking-[-0.06em] text-[#14211c] sm:text-6xl">
            {noticia.titulo}
          </h1>
          {noticia.resumen && (
            <p className="mt-6 text-lg leading-8 text-[#66736d]">
              {noticia.resumen}
            </p>
          )}
        </ScrollReveal>
      </header>
      {noticia.imagen_url && (
        <ScrollReveal className="mx-auto -mt-2 max-w-6xl px-5 sm:px-8" direction="scale">
          <img
            src={noticia.imagen_url}
            alt={noticia.titulo}
            className="max-h-[560px] w-full rounded-[1.5rem] object-cover"
          />
        </ScrollReveal>
      )}
      <ScrollReveal className="mx-auto max-w-3xl">
        <div
          className="rich-content px-5 py-14 sm:px-8 sm:py-20"
          dangerouslySetInnerHTML={{ __html: noticia.contenido }}
        />
      </ScrollReveal>
    </article>
  );
}
