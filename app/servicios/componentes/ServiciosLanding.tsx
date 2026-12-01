import {
  ArrowRight,
  ArrowUpRight,
  Blocks,
  Building2,
  CheckCircle2,
  Layers,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { Link } from "react-router";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { ScrollReveal } from "~/components/ScrollReveal";
import type { Servicio } from "~/lib/api";

interface ServiciosLandingProps {
  servicios: Servicio[];
}

const ICONS = [Building2, Zap, Layers, ShieldCheck];

export function ServiciosLanding({ servicios }: ServiciosLandingProps) {
  const [servicioPrincipal, ...restoServicios] = servicios;
  const heroBg =
    servicioPrincipal?.imagen_url ||
    "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1600&q=80";

  return (
    <div className="bg-stone-50 text-emerald-950">
      <section className="relative overflow-hidden bg-emerald-950 text-white">
        <img
          src={heroBg}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover object-center opacity-35"
        />
        <div className="absolute inset-0 bg-linear-to-r from-stone-950/95 via-emerald-950/85 to-emerald-950/60" />
        <div className="pointer-events-none absolute top-12 -right-28 size-96 rounded-full bg-lime-400/10 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-lime-300 backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-lime-300" />
            Rubro y Servicios
          </div>

          <ScrollReveal className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="max-w-3xl text-5xl font-semibold leading-none tracking-tighter sm:text-6xl lg:col-span-7 lg:text-7xl">
              La capacidad correcta para cada desafío.
            </h1>

            <div className="space-y-5 lg:col-span-5 lg:border-l lg:border-white/15 lg:pl-8">
              <p className="text-base leading-7 text-white/75">
                Reunimos especialidades, criterio técnico y coordinación
                continua para acompañarte desde la planificación hasta la
                entrega final.
              </p>
              <div className="flex flex-wrap items-center gap-3">
                <Button
                  asChild
                  className="h-11 rounded-full bg-lime-300 px-6 font-semibold text-emerald-950 hover:bg-lime-200"
                >
                  <Link to="/contacto">
                    Cotizar un servicio
                    <ArrowUpRight className="ml-1.5 size-4" />
                  </Link>
                </Button>
                <a
                  href="#catalogo-servicios"
                  className="inline-flex h-11 items-center rounded-full border border-white/20 bg-white/5 px-5 text-sm font-medium text-white/90 backdrop-blur-sm transition hover:border-lime-300/60 hover:text-lime-200"
                >
                  Explorar especialidades
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal className="mt-14 grid gap-4 rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur-xl sm:grid-cols-3 sm:p-5">
            <div className="flex items-start gap-3.5 rounded-xl p-2">
              <ShieldCheck className="mt-0.5 size-5 shrink-0 text-lime-300" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Seguridad primero
                </p>
                <p className="mt-0.5 text-xs leading-5 text-white/65">
                  Protocolos y control en cada operación.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-xl p-2 sm:border-l sm:border-white/10 sm:pl-5">
              <Zap className="mt-0.5 size-5 shrink-0 text-lime-300" />
              <div>
                <p className="text-sm font-semibold text-white">
                  Precisión técnica
                </p>
                <p className="mt-0.5 text-xs leading-5 text-white/65">
                  Soluciones adaptadas al alcance real del proyecto.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3.5 rounded-xl p-2 sm:border-l sm:border-white/10 sm:pl-5">
              <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-lime-300" />
              <div>
                <p className="text-sm font-semibold text-white">
                  De inicio a entrega
                </p>
                <p className="mt-0.5 text-xs leading-5 text-white/65">
                  Seguimiento claro y cumplimiento de plazos.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section id="catalogo-servicios" className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-12 flex flex-col justify-between gap-4 border-b border-stone-200/80 pb-6 sm:flex-row sm:items-end">
            <div className="flex items-center gap-3">
              <span className="grid size-10 place-items-center rounded-xl bg-emerald-950 text-lime-300">
                <Blocks className="size-5" />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-widest text-emerald-800">
                  Catálogo operativo
                </p>
                <h2 className="text-2xl font-bold tracking-tight text-emerald-950 sm:text-3xl">
                  Capacidades y especialidades
                </h2>
              </div>
            </div>
            {servicios.length > 0 && (
              <p className="text-sm font-medium text-stone-600">
                {servicios.length}{" "}
                {servicios.length === 1
                  ? "línea de servicio activa"
                  : "líneas de servicio activas"}
              </p>
            )}
          </div>

          {servicios.length > 0 ? (
            <div className="space-y-6">
              {servicioPrincipal && (
                <ScrollReveal direction="left">
                  <Card className="overflow-hidden rounded-3xl border-stone-200/90 bg-stone-50/80 py-0 shadow-none">
                    <div className="grid lg:grid-cols-12">
                      <CardContent className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-7">
                        <div>
                          <div className="flex items-center justify-between gap-4">
                            <span className="inline-flex items-center gap-2 rounded-full bg-lime-200/80 px-3.5 py-1 text-xs font-semibold text-emerald-950">
                              <Building2 className="size-3.5" />
                              Servicio Principal · 01
                            </span>
                            <Badge
                              variant="outline"
                              className="border-stone-300 bg-white text-xs text-stone-600"
                            >
                              Destacado
                            </Badge>
                          </div>

                          <h3 className="mt-6 text-3xl font-bold tracking-tight text-emerald-950 sm:text-4xl">
                            {servicioPrincipal.titulo}
                          </h3>

                          <p className="mt-4 text-base leading-7 text-stone-600">
                            {servicioPrincipal.descripcion_corta ||
                              "Soluciones integrales ejecutadas con estándares técnicos exigentes y acompañamiento directo."}
                          </p>
                        </div>

                        <div className="mt-8 flex flex-wrap items-center gap-4 pt-2">
                          <Button
                            asChild
                            className="h-11 rounded-full bg-emerald-950 px-6 text-sm font-semibold text-white hover:bg-emerald-900"
                          >
                            <Link
                              to={`/contacto?servicio=${encodeURIComponent(servicioPrincipal.titulo)}`}
                            >
                              Solicitar cotización
                              <ArrowRight className="ml-2 size-4 text-lime-300" />
                            </Link>
                          </Button>
                          <Link
                            to="/proyectos"
                            className="text-sm font-semibold text-emerald-900 underline-offset-4 hover:underline"
                          >
                            Ver proyectos relacionados
                          </Link>
                        </div>
                      </CardContent>

                      <div className="relative min-h-64 bg-emerald-950 lg:col-span-5 lg:min-h-96">
                        {servicioPrincipal.imagen_url ? (
                          <img
                            src={servicioPrincipal.imagen_url}
                            alt={servicioPrincipal.titulo}
                            className="size-full object-cover transition duration-700 hover:scale-105"
                          />
                        ) : (
                          <div className="flex size-full items-center justify-center p-8 text-sm text-white/60">
                            Imagen referencial del servicio
                          </div>
                        )}
                      </div>
                    </div>
                  </Card>
                </ScrollReveal>
              )}

              {restoServicios.length > 0 && (
                <div className="grid gap-5 md:grid-cols-2">
                  {restoServicios.map((servicio, idx) => {
                    const numero = idx + 2;
                    const Icon = ICONS[numero % ICONS.length];
                    const codigo = String(numero).padStart(2, "0");

                    return (
                      <ScrollReveal key={servicio.id} delay={idx * 90}>
                        <Card className="group relative flex min-h-76 flex-col justify-between overflow-hidden rounded-3xl border-stone-200/90 bg-white py-0 shadow-none transition-all duration-300 hover:-translate-y-0.5 hover:border-emerald-700/35">
                          {servicio.imagen_url && (
                            <img
                              src={servicio.imagen_url}
                              alt=""
                              aria-hidden="true"
                              loading="lazy"
                              className="pointer-events-none absolute inset-0 size-full object-cover opacity-0 transition-all duration-500 group-hover:scale-105 group-hover:opacity-15"
                            />
                          )}

                          <CardContent className="relative z-10 flex h-full flex-col justify-between p-7 sm:p-8">
                            <div>
                              <div className="flex items-center justify-between gap-3">
                                <span className="grid size-12 place-items-center rounded-2xl bg-emerald-950 text-lime-300 transition-colors duration-300 group-hover:bg-lime-300 group-hover:text-emerald-950">
                                  <Icon className="size-5" />
                                </span>
                                <Badge
                                  variant="outline"
                                  className="border-stone-200 bg-white/90 font-mono text-xs text-stone-600"
                                >
                                  SERVICIO {codigo}
                                </Badge>
                              </div>

                              <h3 className="mt-7 text-2xl font-bold tracking-tight text-emerald-950">
                                {servicio.titulo}
                              </h3>

                              <p className="mt-3 text-sm leading-7 text-stone-600">
                                {servicio.descripcion_corta ||
                                  "Ejecución responsable, supervisión constante y respaldo técnico adaptado a tu operación."}
                              </p>
                            </div>

                            <div className="mt-8 border-t border-stone-100 pt-4">
                              <Link
                                to={`/contacto?servicio=${encodeURIComponent(servicio.titulo)}`}
                                className="inline-flex items-center gap-1.5 text-sm font-semibold text-emerald-900 transition group-hover:text-emerald-950"
                              >
                                Consultar por este servicio
                                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                              </Link>
                            </div>
                          </CardContent>
                        </Card>
                      </ScrollReveal>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-stone-300 bg-stone-50 p-10 text-center">
              <p className="text-sm font-medium text-stone-600">
                Estamos actualizando el catálogo de servicios desde el panel
                administrativo.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
