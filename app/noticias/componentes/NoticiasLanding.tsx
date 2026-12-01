import { ArrowUpRight, CalendarDays } from "lucide-react";
import { Link } from "react-router";
import { Badge } from "~/components/ui/badge";
import { Card, CardContent } from "~/components/ui/card";
import { ScrollReveal } from "~/components/ScrollReveal";
import type { Noticia } from "~/lib/api";

interface NoticiasLandingProps {
  noticias: Noticia[];
}

export function NoticiasLanding({ noticias }: NoticiasLandingProps) {
  return (
    <>
      <section className="bg-[#14211c] text-white">
        <ScrollReveal className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-lime-300">
            Bitácora
          </p>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[0.96] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
            Lo que estamos pensando y haciendo.
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-white/65 sm:text-lg">
            Actualizaciones, perspectivas y noticias de nuestros equipos y
            proyectos.
          </p>
        </ScrollReveal>
      </section>
      <section className="bg-[#f4f6f1] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {noticias.length ? (
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {noticias.map((noticia, index) => (
                <ScrollReveal
                  key={noticia.id}
                  delay={Math.min(index * 90, 450)}
                  direction={index % 2 === 0 ? "up" : "scale"}
                  className={
                    index === 0 ? "md:col-span-2 lg:col-span-2" : ""
                  }
                >
                <Link
                  to={`/noticias/${noticia.slug}`}
                  className="group block"
                >
                  <Card className="h-full overflow-hidden rounded-[1.5rem] border-[#e2e8e0] bg-white py-0 shadow-none transition hover:-translate-y-1 hover:shadow-xl hover:shadow-emerald-950/5">
                    <div className="relative aspect-[1.65] overflow-hidden bg-[#e2e9df]">
                      {noticia.imagen_url && (
                        <img
                          src={noticia.imagen_url}
                          alt=""
                          loading="lazy"
                          className="size-full object-cover transition duration-700 group-hover:scale-105"
                        />
                      )}
                      <Badge className="absolute left-5 top-5 bg-lime-300 text-emerald-950">
                        0{index + 1}
                      </Badge>
                    </div>
                    <CardContent className="p-6 sm:p-7">
                      {noticia.fecha_publicacion && (
                        <p className="mb-3 flex items-center gap-2 text-xs text-[#738078]">
                          <CalendarDays className="size-3.5" />
                          {new Date(noticia.fecha_publicacion).toLocaleDateString(
                            "es-PE",
                            { day: "numeric", month: "long", year: "numeric" },
                          )}
                        </p>
                      )}
                      <h2 className="text-xl font-semibold leading-snug tracking-tight text-[#14211c] group-hover:text-emerald-800 sm:text-2xl">
                        {noticia.titulo}
                      </h2>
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
          ) : (
            <p className="rounded-2xl border border-dashed border-[#d6dfd5] bg-white p-8 text-sm text-[#66736d]">
              No hay noticias publicadas por el momento.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
