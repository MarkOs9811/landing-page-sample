import {
  ArrowUpRight,
  Building2,
  Calendar,
  FolderKanban,
  MapPin,
} from "lucide-react";
import { Link } from "react-router";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { SectionHeading } from "~/components/SectionHeading";
import { ScrollReveal } from "~/components/ScrollReveal";
import type { Proyecto } from "~/lib/api";

interface ProjectsPreviewProps {
  proyectos: Proyecto[];
}

interface ProjectCardProps {
  proyecto: Proyecto;
  index: number;
}

function obtenerAnio(fecha: string | null): string | null {
  if (!fecha) return null;
  return fecha.match(/^(\d{4})/)?.[1] ?? null;
}

function ProjectCard({ proyecto, index }: ProjectCardProps) {
  const esDestacado = index === 0;
  const indice = String(index + 1).padStart(2, "0");
  const anio = obtenerAnio(proyecto.fecha_ejecucion);

  return (
    <Link
      to={`/proyectos/${proyecto.slug}`}
      className={`group block ${esDestacado ? "lg:col-span-7" : "lg:col-span-5"}`}
    >
      <Card className="relative flex min-h-96 flex-col justify-between overflow-hidden rounded-3xl border-white/10 bg-emerald-900/40 py-0 shadow-none transition-all duration-500 hover:-translate-y-1 hover:border-lime-300/40 sm:min-h-112">
        {proyecto.imagen_portada_url ? (
          <img
            src={proyecto.imagen_portada_url}
            alt={proyecto.titulo}
            loading="lazy"
            className="absolute inset-0 size-full object-cover transition duration-700 ease-out group-hover:scale-105"
          />
        ) : (
          <div className="absolute inset-0 bg-radial from-emerald-800/40 via-emerald-950 to-stone-950" />
        )}

        <div className="absolute inset-0 bg-linear-to-t from-stone-950 via-stone-950/55 to-stone-950/15 transition-opacity duration-500 group-hover:opacity-90" />

        <div className="relative z-10 flex items-center justify-between gap-3 p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2">
            {proyecto.categoria && (
              <Badge className="rounded-full border border-white/15 bg-stone-950/55 px-3.5 py-1 text-xs font-medium text-lime-200 backdrop-blur-md">
                {proyecto.categoria}
              </Badge>
            )}
            {anio && (
              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-xs font-medium text-white/80 backdrop-blur-md">
                <Calendar className="size-3 text-lime-300" />
                {anio}
              </span>
            )}
          </div>

          <span className="font-mono text-xs font-semibold tracking-widest text-white/50">
            {indice}
          </span>
        </div>

        <CardContent className="relative z-10 mt-auto flex flex-col p-6 pt-0 sm:p-8 sm:pt-0">
          <h3
            className={`max-w-xl font-semibold leading-tight tracking-tight text-white transition-colors group-hover:text-lime-200 ${
              esDestacado
                ? "text-2xl sm:text-3xl lg:text-4xl"
                : "text-2xl sm:text-3xl"
            }`}
          >
            {proyecto.titulo}
          </h3>

          {proyecto.resumen && (
            <p className="mt-3 line-clamp-2 max-w-xl text-sm leading-6 text-white/70">
              {proyecto.resumen}
            </p>
          )}

          <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/12 pt-4 text-sm text-white/75">
            <div className="flex min-w-0 flex-wrap items-center gap-x-4 gap-y-1">
              {proyecto.cliente && (
                <span className="flex items-center gap-1.5 truncate">
                  <Building2 className="size-4 shrink-0 text-lime-300" />
                  <span className="truncate">{proyecto.cliente}</span>
                </span>
              )}
              {proyecto.ubicacion && (
                <span className="flex items-center gap-1.5 truncate">
                  <MapPin className="size-4 shrink-0 text-lime-300" />
                  <span className="truncate">{proyecto.ubicacion}</span>
                </span>
              )}
              {!proyecto.cliente && !proyecto.ubicacion && (
                <span className="flex items-center gap-1.5">
                  <MapPin className="size-4 shrink-0 text-lime-300" />
                  Proyecto ejecutado
                </span>
              )}
            </div>

            <span className="grid size-10 shrink-0 place-items-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:border-lime-300 group-hover:bg-lime-300 group-hover:text-emerald-950">
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function ProjectsEmptyState() {
  return (
    <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-white/15 bg-white/5 px-6 py-14 text-center">
      <FolderKanban className="size-8 text-lime-300/80" />
      <p className="mt-3 text-sm font-medium text-white/75">
        Muy pronto compartiremos nuevos proyectos ejecutados.
      </p>
    </div>
  );
}

export function ProjectsPreview({ proyectos }: ProjectsPreviewProps) {
  return (
    <section className="relative overflow-hidden bg-emerald-950 py-24 text-white sm:py-32">
      <div className="pointer-events-none absolute -top-40 right-0 size-128 rounded-full bg-lime-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -left-24 size-96 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6 border-b border-white/10 pb-10">
          <ScrollReveal>
            <SectionHeading
              eyebrow="Hecho en equipo"
              title="Trabajo real. Impacto que permanece."
              description="Una muestra de los retos que nos han permitido llevar las ideas a la obra."
              light
            />
          </ScrollReveal>
          <Button
            asChild
            className="h-11 rounded-full bg-lime-300 px-6 font-semibold text-emerald-950 transition hover:bg-lime-200"
          >
            <Link to="/proyectos">
              Ver portafolio completo <ArrowUpRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>

        {proyectos.length > 0 ? (
          <div className="mt-12 grid gap-6 lg:grid-cols-12">
            {proyectos.map((proyecto, index) => (
              <ScrollReveal
                key={proyecto.id}
                delay={index * 110}
                direction={index === 0 ? "left" : "right"}
                className={index === 0 ? "lg:col-span-7" : "lg:col-span-5"}
              >
                <ProjectCard proyecto={proyecto} index={index} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <ProjectsEmptyState />
        )}
      </div>
    </section>
  );
}
