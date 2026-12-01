import { ArrowUpRight, Building2, MapPin } from "lucide-react";
import { Link } from "react-router";
import { Badge } from "~/components/ui/badge";
import { Card, CardContent } from "~/components/ui/card";
import { ScrollReveal } from "~/components/ScrollReveal";
import type { Proyecto } from "~/lib/api";

interface ProyectosLandingProps {
  proyectos: Proyecto[];
}

export function ProyectosLanding({ proyectos }: ProyectosLandingProps) {
  return (
    <>
      <section className="bg-[#edf1e9]">
        <ScrollReveal className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
            Experiencia en terreno
          </p>
          <h1 className="max-w-5xl text-5xl font-semibold leading-[0.96] tracking-[-0.065em] text-[#14211c] sm:text-6xl lg:text-7xl">
            Cada proyecto deja una historia.
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-[#66736d] sm:text-lg">
            Explora el trabajo que hacemos junto a nuestros clientes y equipos
            en terreno.
          </p>
        </ScrollReveal>
      </section>
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          {proyectos.length ? (
            <div className="grid gap-5 md:grid-cols-2">
              {proyectos.map((proyecto, index) => (
                <ScrollReveal
                  key={proyecto.id}
                  delay={Math.min(index * 90, 450)}
                  direction={index % 2 === 0 ? "up" : "scale"}
                  className={index === 0 ? "md:col-span-2" : ""}
                >
                <Link
                  to={`/proyectos/${proyecto.slug}`}
                  className="group block"
                >
                  <Card className="relative min-h-[320px] overflow-hidden rounded-[1.5rem] border-0 bg-[#203329] py-0 shadow-none sm:min-h-[420px]">
                    {proyecto.imagen_portada_url && (
                      <img
                        src={proyecto.imagen_portada_url}
                        alt={proyecto.titulo}
                        loading="lazy"
                        className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#101a14]/95 via-[#101a14]/15 to-transparent" />
                    <CardContent className="relative mt-auto flex flex-col p-6 text-white sm:p-8">
                      {proyecto.categoria && (
                        <Badge className="mb-4 border-white/20 bg-white/15 text-white backdrop-blur-md">
                          {proyecto.categoria}
                        </Badge>
                      )}
                      <h2 className="max-w-2xl text-2xl font-semibold tracking-tight sm:text-3xl">
                        {proyecto.titulo}
                      </h2>
                      {proyecto.resumen && (
                        <p className="mt-2 max-w-2xl text-sm leading-6 text-white/75">
                          {proyecto.resumen}
                        </p>
                      )}
                      <div className="mt-5 flex items-center justify-between gap-4">
                        <div className="flex items-center gap-4 text-xs text-white/75">
                          {proyecto.cliente && (
                            <span className="flex items-center gap-1.5">
                              <Building2 className="size-3.5 text-lime-300" />
                              {proyecto.cliente}
                            </span>
                          )}
                          {proyecto.ubicacion && (
                            <span className="flex items-center gap-1.5">
                              <MapPin className="size-3.5 text-lime-300" />
                              {proyecto.ubicacion}
                            </span>
                          )}
                        </div>
                        <ArrowUpRight className="size-5 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
                      </div>
                    </CardContent>
                  </Card>
                </Link>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <p className="rounded-2xl border border-dashed border-[#d6dfd5] p-8 text-sm text-[#66736d]">
              Estamos preparando la galería de proyectos.
            </p>
          )}
        </div>
      </section>
    </>
  );
}
