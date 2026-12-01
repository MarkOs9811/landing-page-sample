import {
  ArrowUpRight,
  Blocks,
  Building2,
  Layers,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { SectionHeading } from "~/components/SectionHeading";
import { ScrollReveal } from "~/components/ScrollReveal";
import type { Servicio } from "~/lib/api";

interface ServicesPreviewProps {
  servicios: Servicio[];
}

interface ServiceCardProps {
  servicio: Servicio;
  index: number;
}

const SERVICE_ICONS = [Building2, Zap, Layers, ShieldCheck];

function ServiceCard({ servicio, index }: ServiceCardProps) {
  const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
  const numero = String(index + 1).padStart(2, "0");

  return (
    <Link to="/servicios" className="group block">
      <Card className="relative flex min-h-72 flex-col justify-between overflow-hidden rounded-3xl border-stone-200/90 bg-white py-0 shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-emerald-800/30 hover:shadow-xl hover:shadow-emerald-950/5">
        {servicio.imagen_url && (
          <img
            src={servicio.imagen_url}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="pointer-events-none absolute inset-0 size-full object-cover opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-10"
          />
        )}

        <CardContent className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-8">
          <div>
            <div className="flex items-center justify-between gap-4">
              <span className="grid size-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-900 transition-colors duration-300 group-hover:bg-emerald-950 group-hover:text-lime-300">
                <Icon className="size-5" />
              </span>

              <span className="rounded-full border border-stone-200 bg-stone-50 px-3 py-1 font-mono text-xs font-semibold text-stone-500 transition-colors group-hover:border-lime-300 group-hover:bg-lime-200/70 group-hover:text-emerald-950">
                {numero}
              </span>
            </div>

            <div className="mt-7 h-1 w-10 rounded-full bg-lime-400 transition-all duration-300 group-hover:w-16" />

            <h3 className="mt-4 text-2xl font-semibold tracking-tight text-emerald-950">
              {servicio.titulo}
            </h3>

            <p className="mt-2.5 max-w-lg text-sm leading-6 text-stone-600">
              {servicio.descripcion_corta ||
                "Experiencia, calidad y soluciones diseñadas para cada desafío operativo."}
            </p>
          </div>

          <div className="mt-8 flex items-center justify-between border-t border-stone-100 pt-4">
            <span className="text-sm font-semibold text-emerald-900 transition-colors group-hover:text-emerald-950">
              Explorar especialidad
            </span>

            <span className="grid size-8 place-items-center rounded-full bg-stone-100 text-emerald-950 transition-all duration-300 group-hover:bg-lime-300">
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

function ServicesEmptyState() {
  return (
    <Card className="mt-12 rounded-3xl border-none bg-white/80 shadow-none">
      <CardContent className="flex flex-col items-center justify-center py-14 text-center">
        <span className="grid size-12 place-items-center rounded-2xl bg-emerald-50 text-emerald-800">
          <Blocks className="size-5" />
        </span>
        <p className="mt-4 text-sm font-medium text-stone-600">
          Estamos preparando nuestro catálogo de soluciones.
        </p>
      </CardContent>
    </Card>
  );
}

export function ServicesPreview({ servicios }: ServicesPreviewProps) {
  return (
    <section
      id="servicios"
      className="relative overflow-hidden bg-stone-50 py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute -top-32 right-0 size-96 rounded-full bg-radial from-emerald-500/10 via-transparent to-transparent blur-2xl" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <ScrollReveal>
            <SectionHeading
              eyebrow="En qué somos buenos"
              title="Expertos para resolver lo complejo."
              description="Un solo equipo para conectar estrategia, ingeniería y ejecución en terreno."
            />
          </ScrollReveal>

          <Button
            asChild
            variant="outline"
            className="h-11 rounded-full border-stone-300 bg-white px-6 font-semibold text-emerald-950 transition hover:border-emerald-950 hover:bg-emerald-950 hover:text-lime-300"
          >
            <Link to="/servicios">
              Todos los servicios <ArrowUpRight data-icon="inline-end" />
            </Link>
          </Button>
        </div>

        {servicios.length > 0 ? (
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {servicios.map((servicio, index) => (
              <ScrollReveal
                key={servicio.id}
                delay={index * 90}
                direction={index % 2 === 0 ? "up" : "scale"}
              >
                <ServiceCard servicio={servicio} index={index} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <ServicesEmptyState />
        )}
      </div>
    </section>
  );
}
