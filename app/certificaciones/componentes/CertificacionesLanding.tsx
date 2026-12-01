import { ArrowDownToLine, BadgeCheck, ShieldCheck } from "lucide-react";
import { Badge } from "~/components/ui/badge";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { ScrollReveal } from "~/components/ScrollReveal";
import type { Certificacion } from "~/lib/api";

interface CertificacionesLandingProps {
  certificaciones: Certificacion[];
}

export function CertificacionesLanding({
  certificaciones,
}: CertificacionesLandingProps) {
  return (
    <>
      <section className="relative overflow-hidden bg-[#14211c] text-white">
        <div className="absolute -right-24 -top-40 size-[30rem] rounded-full bg-lime-300/10 blur-3xl" />
        <ScrollReveal className="relative mx-auto grid max-w-7xl gap-10 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_0.55fr] lg:items-end lg:px-12">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-lime-300">
              Seguridad y calidad
            </p>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[0.96] tracking-[-0.065em] sm:text-6xl lg:text-7xl">
              Confianza respaldada por estándares.
            </h1>

            <p className="max-w-lg text-base leading-7 text-white/65">
              Nuestro compromiso con el trabajo responsable se refleja en las
              certificaciones y acreditaciones de la organización.
            </p>
          </div>
        </ScrollReveal>
      </section>
      <section className="bg-[#f4f6f1] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="mb-10 flex items-center gap-3">
            <ShieldCheck className="size-5 text-emerald-700" />
            <p className="text-sm font-semibold text-[#14211c]">
              Certificaciones y acreditaciones
            </p>
          </div>
          {certificaciones.length ? (
            <div className="grid gap-4 md:grid-cols-2">
              {certificaciones.map((certificacion, index) => (
                <ScrollReveal key={certificacion.id} delay={index * 90}>
                  <Card className="rounded-[1.5rem] border-[#e2e8e0] bg-white py-0 shadow-none">
                    <CardContent className="flex flex-col gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
                      <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-[#edf4eb]">
                        {certificacion.imagen_url ? (
                          <img
                            src={certificacion.imagen_url}
                            alt=""
                            loading="lazy"
                            className="size-11 object-contain"
                          />
                        ) : (
                          <BadgeCheck className="size-7 text-emerald-800" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <Badge variant="lime">Certificación</Badge>
                        <h2 className="mt-3 text-xl font-semibold tracking-tight text-[#14211c]">
                          {certificacion.nombre}
                        </h2>
                        <p className="mt-1 text-sm text-[#66736d]">
                          {[certificacion.entidad_emisora, certificacion.codigo]
                            .filter(Boolean)
                            .join(" · ") || "Acreditación de la organización"}
                        </p>
                        {certificacion.anio && (
                          <p className="mt-2 text-xs font-medium text-emerald-800">
                            Año {certificacion.anio}
                          </p>
                        )}
                      </div>
                      {certificacion.archivo_pdf_url && (
                        <Button
                          asChild
                          variant="outline"
                          size="icon"
                          className="size-11 shrink-0 rounded-full"
                        >
                          <a
                            href={certificacion.archivo_pdf_url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Descargar ${certificacion.nombre}`}
                          >
                            <ArrowDownToLine />
                          </a>
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                </ScrollReveal>
              ))}
            </div>
          ) : (
            <ScrollReveal>
              <Card className="rounded-3xl border-dashed bg-white/70 shadow-none">
                <CardContent className="flex items-center gap-4 p-8">
                  <BadgeCheck className="size-6 shrink-0 text-emerald-700" />
                  <p className="text-sm leading-6 text-[#66736d]">
                    La información de certificaciones estará disponible
                    próximamente. Para consultas, ponte en contacto con nuestro
                    equipo.
                  </p>
                </CardContent>
              </Card>
            </ScrollReveal>
          )}
        </div>
      </section>
    </>
  );
}
