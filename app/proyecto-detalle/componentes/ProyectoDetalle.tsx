import { ArrowLeft, ArrowUpRight, MapPin } from "lucide-react";
import { Link } from "react-router";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { ScrollReveal } from "~/components/ScrollReveal";
import type { Proyecto } from "~/lib/api";

interface ProyectoDetalleProps {
  proyecto: Proyecto;
}

export function ProyectoDetalle({ proyecto }: ProyectoDetalleProps) {
  return (
    <>
      <section className="bg-[#14211c] text-white">
        <ScrollReveal className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <Button
            asChild
            variant="link"
            className="mb-10 h-auto p-0 text-white/70 hover:text-lime-300"
          >
            <Link to="/proyectos">
              <ArrowLeft data-icon="inline-start" />
              Volver a proyectos
            </Link>
          </Button>
          {proyecto.categoria && (
            <Badge className="mb-5 bg-lime-300 text-emerald-950">
              {proyecto.categoria}
            </Badge>
          )}
          <h1 className="max-w-5xl text-4xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
            {proyecto.titulo}
          </h1>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-white/65">
            {proyecto.cliente && <span>{proyecto.cliente}</span>}
            {proyecto.ubicacion && (
              <span className="flex items-center gap-2">
                <MapPin className="size-4 text-lime-300" />
                {proyecto.ubicacion}
              </span>
            )}
            {proyecto.fecha_ejecucion && (
              <span>{proyecto.fecha_ejecucion}</span>
            )}
          </div>
        </ScrollReveal>
      </section>
      {proyecto.imagen_portada_url && (
        <ScrollReveal
          className="mx-auto -mt-2 max-w-7xl px-5 sm:px-8 lg:px-12"
          direction="scale"
        >
          <img
            src={proyecto.imagen_portada_url}
            alt={proyecto.titulo}
            className="max-h-[620px] w-full rounded-[1.5rem] object-cover"
          />
        </ScrollReveal>
      )}
      <section className="bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_0.4fr] lg:px-12">
          <ScrollReveal>
            <div>
              {proyecto.resumen && (
                <p className="mb-8 text-xl leading-8 text-[#52625a]">
                  {proyecto.resumen}
                </p>
              )}
              {proyecto.descripcion && (
                <div
                  className="rich-content max-w-none"
                  dangerouslySetInnerHTML={{ __html: proyecto.descripcion }}
                />
              )}
            </div>
          </ScrollReveal>
          <ScrollReveal delay={100} direction="right">
            <aside className="h-fit rounded-[1.5rem] bg-[#edf1e9] p-6 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-emerald-700">
                ¿Tienes un reto similar?
              </p>
              <p className="mt-3 text-xl font-semibold leading-snug text-[#14211c]">
                Hablemos de cómo podemos ayudarte.
              </p>
              <Button
                asChild
                className="mt-6 h-11 rounded-full bg-[#173b2d] px-5 text-white hover:bg-[#22543f]"
              >
                <Link to="/contacto">
                  Iniciar conversación <ArrowUpRight data-icon="inline-end" />
                </Link>
              </Button>
            </aside>
          </ScrollReveal>
        </div>
        {proyecto.galeria_urls.length > 0 && (
          <div className="mx-auto mt-14 grid max-w-7xl gap-4 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:px-12">
            {proyecto.galeria_urls.map((url, index) => (
              <ScrollReveal key={`${url}-${index}`} delay={index * 70}>
                <img
                  src={url}
                  alt={`${proyecto.titulo}, imagen ${index + 1}`}
                  loading="lazy"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </ScrollReveal>
            ))}
          </div>
        )}
      </section>
    </>
  );
}
