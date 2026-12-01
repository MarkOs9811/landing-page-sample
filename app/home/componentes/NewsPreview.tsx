import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { SectionHeading } from "~/components/SectionHeading";
import { ScrollReveal } from "~/components/ScrollReveal";
import type { Noticia } from "~/lib/api";

interface NewsPreviewProps {
  noticias: Noticia[];
}

export function NewsPreview({ noticias }: NewsPreviewProps) {
  if (!noticias.length) return null;

  return (
    <section className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Notas desde el terreno"
              title="Ideas, avances y novedades."
            />
          </ScrollReveal>
          <Button
            asChild
            variant="outline"
            className="h-11 rounded-full border-[#cbd4cb] px-5 text-[#173b2d]"
          >
            <Link to="/noticias">
              Ir al blog <ArrowUpRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {noticias.map((noticia, index) => (
            <ScrollReveal
              key={noticia.id}
              delay={index * 90}
              direction={index % 2 === 0 ? "up" : "scale"}
            >
              <Link
                to={`/noticias/${noticia.slug}`}
                className="group block h-full"
              >
                <Card className="h-full overflow-hidden rounded-[1.5rem] border-[#e8ece7] bg-[#fafbf8] py-0 shadow-none transition hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/5">
                  <div className="relative aspect-[1.5] overflow-hidden bg-[#e4e9e2]">
                    {noticia.imagen_url && (
                      <img
                        src={noticia.imagen_url}
                        alt=""
                        loading="lazy"
                        className="size-full object-cover transition duration-500 group-hover:scale-105"
                      />
                    )}
                    <span className="absolute left-4 top-4 grid size-10 place-items-center rounded-full bg-lime-300 text-emerald-950">
                      <span className="text-xs font-bold">0{index + 1}</span>
                    </span>
                  </div>
                  <CardContent className="p-6">
                    {noticia.fecha_publicacion && (
                      <p className="mb-3 flex items-center gap-2 text-xs text-[#738078]">
                        <CalendarDays className="size-3.5" />
                        {new Date(noticia.fecha_publicacion).toLocaleDateString(
                          "es-PE",
                          { day: "numeric", month: "long", year: "numeric" },
                        )}
                      </p>
                    )}
                    <h3 className="text-lg font-semibold leading-snug tracking-tight text-[#14211c] group-hover:text-emerald-800">
                      {noticia.titulo}
                    </h3>
                    {noticia.resumen && (
                      <p className="mt-3 line-clamp-3 text-sm leading-6 text-[#66736d]">
                        {noticia.resumen}
                      </p>
                    )}
                    <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-emerald-800">
                      Leer artículo
                      <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
