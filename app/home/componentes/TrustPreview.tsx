import { ArrowUpRight, BadgeCheck, HardHat, Leaf, ShieldCheck } from "lucide-react";
import { Link } from "react-router";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { SectionHeading } from "~/components/SectionHeading";
import { ScrollReveal } from "~/components/ScrollReveal";
import type { Certificacion } from "~/lib/api";

interface TrustPreviewProps {
  certificaciones: Certificacion[];
}

const values = [
  { icon: ShieldCheck, title: "Seguridad en terreno" },
  { icon: BadgeCheck, title: "Calidad en cada etapa" },
  { icon: Leaf, title: "Responsabilidad ambiental" },
  { icon: HardHat, title: "Equipos especializados" },
];

export function TrustPreview({ certificaciones }: TrustPreviewProps) {
  return (
    <section className="bg-[#edf1e9] py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:px-12">
        <ScrollReveal direction="left">
          <div>
            <SectionHeading
              eyebrow="La confianza se demuestra"
              title="Cuidamos cómo llegamos al resultado."
              description="La excelencia también está en las decisiones que tomamos en el camino: seguridad, calidad y respeto por el entorno."
            />
            <Button
              asChild
              variant="link"
              className="mt-7 h-auto p-0 text-sm font-semibold text-emerald-800"
            >
              <Link to="/certificaciones">
                Ver certificaciones y estándares
                <ArrowUpRight data-icon="inline-end" />
              </Link>
            </Button>
          </div>
        </ScrollReveal>
        <div className="grid gap-3 sm:grid-cols-2">
          {certificaciones.length
            ? certificaciones.map((certificacion, index) => (
                <ScrollReveal key={certificacion.id} delay={index * 80}>
                  <Card className="min-h-36 justify-between rounded-2xl border-white bg-white/80 py-5 shadow-none">
                    <CardContent className="flex items-start justify-between gap-4 px-5">
                      <div>
                        <Badge variant="lime">Certificación</Badge>
                        <h3 className="mt-4 text-base font-semibold text-[#14211c]">
                          {certificacion.nombre}
                        </h3>
                        {(certificacion.entidad_emisora ||
                          certificacion.anio) && (
                          <p className="mt-1 text-xs text-[#66736d]">
                            {[certificacion.entidad_emisora, certificacion.anio]
                              .filter(Boolean)
                              .join(" · ")}
                          </p>
                        )}
                      </div>
                      {certificacion.imagen_url ? (
                        <img
                          src={certificacion.imagen_url}
                          alt=""
                          loading="lazy"
                          className="size-10 shrink-0 object-contain"
                        />
                      ) : (
                        <BadgeCheck className="size-5 shrink-0 text-emerald-700" />
                      )}
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))
            : values.map(({ icon: Icon, title }, index) => (
                <ScrollReveal key={title} delay={index * 80}>
                  <Card className="min-h-36 justify-end rounded-2xl border-white bg-white/80 py-5 shadow-none">
                    <CardContent className="flex items-center gap-4 px-5">
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-[#e1ecdf] text-emerald-800">
                        <Icon className="size-5" />
                      </span>
                      <h3 className="text-sm font-semibold text-[#14211c]">
                        {title}
                      </h3>
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
        </div>
      </div>
    </section>
  );
}
