import { ArrowUpRight, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Form, Link } from "react-router";
import { Button } from "~/components/ui/button";
import { Card, CardContent } from "~/components/ui/card";
import { Input } from "~/components/ui/input";
import { Textarea } from "~/components/ui/textarea";
import { ScrollReveal } from "~/components/ScrollReveal";
import type { ConfiguracionSitio } from "~/lib/api";

type ContactActionData =
  | { ok: true; mensaje: string }
  | { ok: false; error: string };

interface ContactoLandingProps {
  config: ConfiguracionSitio | null;
  actionData: ContactActionData | undefined;
  enviando: boolean;
}

export function ContactoLanding({
  config,
  actionData,
  enviando,
}: ContactoLandingProps) {
  const whatsapp = config?.whatsapp?.replace(/\D/g, "");

  return (
    <section className="bg-[#edf1e9] py-14 sm:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <ScrollReveal className="mb-12 grid gap-8 lg:grid-cols-[1fr_0.65fr] lg:items-end">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.24em] text-emerald-700">
              Empecemos algo bueno
            </p>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[0.96] tracking-[-0.065em] text-[#14211c] sm:text-6xl lg:text-7xl">
              Cuéntanos qué tienes en mente.
            </h1>
          </div>
          <p className="max-w-lg text-base leading-7 text-[#66736d]">
            Comparte algunos detalles y nuestro equipo se pondrá en contacto
            contigo para explorar el siguiente paso.
          </p>
        </ScrollReveal>

        <div className="grid gap-5 lg:grid-cols-[1fr_0.45fr]">
          <ScrollReveal direction="left">
          <Card className="rounded-[1.5rem] border-white bg-white py-0 shadow-sm shadow-emerald-950/5">
            <CardContent className="p-6 sm:p-9">
              {actionData?.ok && (
                <div
                  role="status"
                  className="mb-6 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900"
                >
                  {actionData.mensaje ||
                    "Tu mensaje fue enviado correctamente."}
                </div>
              )}
              {actionData && !actionData.ok && (
                <div
                  role="alert"
                  className="mb-6 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-800"
                >
                  {actionData.error}
                </div>
              )}
              <Form method="post" className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <label className="space-y-2 text-sm font-medium text-[#14211c]">
                    Nombre <span className="text-emerald-700">*</span>
                    <Input name="nombre" autoComplete="name" required />
                  </label>
                  <label className="space-y-2 text-sm font-medium text-[#14211c]">
                    Empresa
                    <Input name="empresa" autoComplete="organization" />
                  </label>
                  <label className="space-y-2 text-sm font-medium text-[#14211c]">
                    Correo <span className="text-emerald-700">*</span>
                    <Input
                      type="email"
                      name="correo"
                      autoComplete="email"
                      required
                    />
                  </label>
                  <label className="space-y-2 text-sm font-medium text-[#14211c]">
                    Teléfono
                    <Input name="telefono" type="tel" autoComplete="tel" />
                  </label>
                </div>
                <label className="block space-y-2 text-sm font-medium text-[#14211c]">
                  Asunto
                  <Input name="asunto" />
                </label>
                <label className="block space-y-2 text-sm font-medium text-[#14211c]">
                  ¿Cómo podemos ayudarte?{" "}
                  <span className="text-emerald-700">*</span>
                  <Textarea name="mensaje" rows={5} required />
                </label>
                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <p className="text-xs text-[#738078]">
                    Los campos marcados con * son obligatorios.
                  </p>
                  <Button
                    type="submit"
                    size="lg"
                    disabled={enviando}
                    className="h-12 rounded-full bg-[#173b2d] px-6 text-white hover:bg-[#22543f]"
                  >
                    {enviando ? "Enviando…" : "Enviar mensaje"}
                    <ArrowUpRight data-icon="inline-end" />
                  </Button>
                </div>
              </Form>
            </CardContent>
          </Card>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100}>
          <Card className="rounded-[1.5rem] border-[#183e30] bg-[#183e30] py-0 text-white shadow-none">
            <CardContent className="flex h-full flex-col p-6 sm:p-8">
              <span className="grid size-12 place-items-center rounded-2xl bg-lime-300 text-emerald-950">
                <MessageCircle className="size-5" />
              </span>
              <h2 className="mt-7 text-2xl font-semibold tracking-tight">
                ¿Prefieres hablar?
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/65">
                Elige el canal que te resulte más cómodo. Te responderemos lo
                antes posible.
              </p>
              <div className="mt-8 space-y-4">
                {config?.correo_contacto && (
                  <a
                    href={`mailto:${config.correo_contacto}`}
                    className="flex items-center gap-3 text-sm text-white/85 transition hover:text-lime-300"
                  >
                    <Mail className="size-4 text-lime-300" />
                    {config.correo_contacto}
                  </a>
                )}
                {config?.telefono && (
                  <a
                    href={`tel:${config.telefono}`}
                    className="flex items-center gap-3 text-sm text-white/85 transition hover:text-lime-300"
                  >
                    <Phone className="size-4 text-lime-300" />
                    {config.telefono}
                  </a>
                )}
                {config?.direccion && (
                  <p className="flex items-start gap-3 text-sm leading-6 text-white/70">
                    <MapPin className="mt-0.5 size-4 shrink-0 text-lime-300" />
                    {config.direccion}
                  </p>
                )}
              </div>
              <div className="mt-auto pt-10">
                <Button
                  asChild
                  variant="outline"
                  className="h-11 rounded-full border-white/25 bg-white/5 text-white hover:bg-white/10 hover:text-white"
                >
                  {whatsapp ? (
                    <a
                      href={`https://wa.me/${whatsapp}`}
                      target="_blank"
                      rel="noreferrer"
                    >
                      Abrir WhatsApp
                      <ArrowUpRight data-icon="inline-end" />
                    </a>
                  ) : (
                    <Link to="/contacto">
                      Escríbenos
                      <ArrowUpRight data-icon="inline-end" />
                    </Link>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
