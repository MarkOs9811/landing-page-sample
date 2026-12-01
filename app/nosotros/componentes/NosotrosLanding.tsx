import { ArrowRight, Compass, Eye, HeartHandshake, Target } from "lucide-react";
import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { ScrollReveal } from "~/components/ScrollReveal";
import type { ConfiguracionSitio } from "~/lib/api";

interface NosotrosLandingProps {
  config: ConfiguracionSitio | null;
}

export function NosotrosLanding({ config }: NosotrosLandingProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-[#14211c] text-white">
        <div className="absolute -right-36 -top-40 size-[34rem] rounded-full bg-emerald-500/15 blur-3xl" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:px-12">
          <ScrollReveal direction="left">
            <div>
              <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-lime-300">
                Quiénes somos
              </p>
              <h1 className="max-w-3xl text-5xl font-semibold leading-[0.98] tracking-[-0.06em] sm:text-6xl lg:text-7xl">
                {config?.nosotros_titulo || "Ingeniería para avanzar juntos."}
              </h1>
              <p className="mt-7 max-w-2xl text-base leading-7 text-white/65 sm:text-lg sm:leading-8">
                {config?.nosotros_descripcion
                  ?.replace(/<[^>]*>/g, " ")
                  .replace(/\s+/g, " ")
                  .trim() ||
                  "Somos un equipo que integra experiencia técnica y cercanía para hacer que cada proyecto tenga un impacto positivo y duradero."}
              </p>
              <Button
                asChild
                className="mt-8 h-12 rounded-full bg-lime-300 px-6 text-[#14211c] hover:bg-lime-200"
              >
                <Link to="/contacto">
                  Conversemos <ArrowRight data-icon="inline-end" />
                </Link>
              </Button>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={120}>
            <div className="relative">
              <div className="absolute -left-5 -top-5 size-28 rounded-tl-[2rem] border-l border-t border-lime-300/70" />
              <img
                src={
                  config?.nosotros_imagen_url ||
                  "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1200&q=85"
                }
                alt="Equipo trabajando de manera colaborativa"
                className="relative aspect-[4/3] w-full rounded-[1.5rem] object-cover"
              />
              <div className="absolute -bottom-5 right-4 rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-xl sm:right-8">
                <p className="text-sm font-semibold">
                  Un equipo, muchas miradas.
                </p>
                <p className="mt-1 text-xs text-white/65">
                  Colaboración de principio a fin.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-5 md:grid-cols-2">
            <ScrollReveal>
              <Card className="rounded-[1.5rem] border-[#e7ece7] bg-[#f7f9f5] py-8 shadow-none">
                <CardContent className="px-7 sm:px-9">
                  <span className="grid size-12 place-items-center rounded-2xl bg-lime-200 text-emerald-950">
                    <Target className="size-5" />
                  </span>
                  <h2 className="mt-8 text-2xl font-semibold tracking-tight text-[#14211c]">
                    Nuestra misión
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-[#66736d]">
                    {config?.mision ||
                      "Entregar soluciones confiables que ayuden a nuestros clientes a materializar proyectos con calidad, seguridad y responsabilidad."}
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <Card className="rounded-[1.5rem] border-[#183e30] bg-[#183e30] py-8 text-white shadow-none">
                <CardContent className="px-7 sm:px-9">
                  <span className="grid size-12 place-items-center rounded-2xl bg-white/10 text-lime-300">
                    <Eye className="size-5" />
                  </span>
                  <h2 className="mt-8 text-2xl font-semibold tracking-tight">
                    Nuestra visión
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-white/70">
                    {config?.vision ||
                      "Ser un socio estratégico reconocido por la excelencia de sus equipos y el valor duradero de cada proyecto."}
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
          </div>
          <div className="mt-16 grid gap-10 border-t border-[#e7ece7] pt-10 sm:grid-cols-3">
            {[
              {
                icon: Compass,
                title: "Claridad",
                text: "Alineamos objetivos, expectativas y decisiones.",
              },
              {
                icon: HeartHandshake,
                title: "Colaboración",
                text: "Trabajamos en conjunto con clientes y equipos.",
              },
              {
                icon: Target,
                title: "Responsabilidad",
                text: "Nos hacemos cargo de cada etapa del trabajo.",
              },
            ].map(({ icon: Icon, title, text }, index) => (
              <ScrollReveal key={title} delay={index * 80}>
                <div>
                  <Icon className="size-5 text-emerald-700" />
                  <h3 className="mt-4 font-semibold text-[#14211c]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[#66736d]">
                    {text}
                  </p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
