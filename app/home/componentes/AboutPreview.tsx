import { ArrowUpRight, Eye, Target, type LucideIcon } from "lucide-react";
import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { ScrollReveal } from "~/components/ScrollReveal";
import type { ConfiguracionSitio } from "~/lib/api";

interface AboutPreviewProps {
  config: ConfiguracionSitio | null;
}

interface PilarCardProps {
  icon: LucideIcon;
  titulo: string;
  descripcion: string;
  delay?: number;
}

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=85";

function PilarCard({
  icon: Icon,
  titulo,
  descripcion,
  delay = 0,
}: PilarCardProps) {
  return (
    <ScrollReveal delay={delay} direction="up">
      <Card className="h-full rounded-2xl border-stone-200/90 bg-white py-5 shadow-none transition-colors hover:border-emerald-800/30">
        <CardContent className="flex items-start gap-3.5 px-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-emerald-50 text-emerald-900">
            <Icon className="size-5" />
          </span>
          <div>
            <p className="text-sm font-semibold text-emerald-950">{titulo}</p>
            <p className="mt-1 line-clamp-3 text-xs leading-5 text-stone-600">
              {descripcion}
            </p>
          </div>
        </CardContent>
      </Card>
    </ScrollReveal>
  );
}

export function AboutPreview({ config }: AboutPreviewProps) {
  return (
    <section className="py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:items-center lg:px-12">
        <ScrollReveal direction="left" className="lg:col-span-5">
          <div className="relative">
            <div className="absolute -top-5 -left-5 size-28 rounded-tl-4xl border-t border-l border-emerald-400/70" />
            <img
              src={config?.nosotros_imagen_url || FALLBACK_IMAGE}
              alt={config?.nosotros_titulo || "Espacio de trabajo colaborativo"}
              loading="lazy"
              className="relative aspect-4/3 w-full rounded-3xl object-cover shadow-lg shadow-emerald-950/10"
            />
            <div className="absolute right-4 -bottom-6 max-w-64 rounded-2xl border border-white/10 bg-emerald-950 p-5 text-white shadow-xl shadow-emerald-950/20 sm:right-8">
              <p className="text-sm leading-6 text-white/85">
                “La confianza se construye con consistencia, no con promesas.”
              </p>
              <span className="mt-3 block text-xs font-semibold uppercase tracking-widest text-lime-300">
                Nuestra manera de trabajar
              </span>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal
          direction="right"
          delay={100}
          className="lg:col-span-7 lg:pl-8"
        >
          <p className="mb-4 text-xs font-semibold uppercase tracking-widest text-emerald-800">
            Somos tu socio de proyecto
          </p>

          <h2 className="max-w-2xl text-4xl font-semibold leading-tight tracking-tighter text-emerald-950 sm:text-5xl">
            {config?.nosotros_titulo || "Ingeniería con mirada humana."}
          </h2>

          {config?.nosotros_descripcion ? (
            <div
              className="rich-content mt-6 max-w-none text-sm leading-7 text-stone-600 sm:text-base"
              dangerouslySetInnerHTML={{ __html: config.nosotros_descripcion }}
            />
          ) : (
            <p className="mt-6 max-w-xl text-base leading-7 text-stone-600">
              Combinamos experiencia técnica y cercanía para acompañar cada
              desafío de principio a fin. Escuchamos, planificamos y ejecutamos
              con transparencia, poniendo a las personas y el entorno en el
              centro.
            </p>
          )}

          {(config?.mision || config?.vision) && (
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {config.mision && (
                <PilarCard
                  icon={Target}
                  titulo="Nuestra misión"
                  descripcion={config.mision}
                  delay={0}
                />
              )}
              {config.vision && (
                <PilarCard
                  icon={Eye}
                  titulo="Nuestra visión"
                  descripcion={config.vision}
                  delay={100}
                />
              )}
            </div>
          )}

          <div className="mt-8">
            <Button
              asChild
              variant="outline"
              className="h-11 rounded-full border-stone-300 bg-white px-6 font-semibold text-emerald-950 transition hover:border-emerald-950 hover:bg-emerald-950 hover:text-lime-300"
            >
              <Link to="/nosotros">
                Conoce al equipo
                <ArrowUpRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
