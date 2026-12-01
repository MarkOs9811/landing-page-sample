import { ArrowDown, ArrowUpRight, MessageCircle, ShieldCheck, Zap } from "lucide-react";
import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { ScrollReveal } from "~/components/ScrollReveal";
import type { ConfiguracionSitio } from "~/lib/api";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=2400&q=90";

interface HomeHeroProps {
  config: ConfiguracionSitio | null;
}

export function HomeHero({ config }: HomeHeroProps) {
  const whatsapp = config?.whatsapp?.replace(/\D/g, "");

  return (
    <section className="relative isolate flex min-h-svh overflow-hidden bg-[#10251b] text-white">
      <div
        aria-hidden="true"
        className="home-cover-image absolute inset-0 -z-20 bg-cover bg-center"
        style={{
          backgroundImage: `url("${config?.hero_imagen_url || HERO_IMAGE}")`,
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#08170f]/90 via-[#0b1c12]/65 to-[#0b1c12]/20"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-[#08170f]/90 via-transparent to-[#08170f]/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_68%_36%,rgba(190,242,100,0.12),transparent_38%)]"
      />

      <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-center px-5 pb-10 pt-32 sm:px-8 sm:pb-14 sm:pt-36 lg:px-14">
        <div className="max-w-4xl">
          <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/10 px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-white/90 shadow-lg shadow-black/5 backdrop-blur-md sm:text-xs">
            <span className="size-2 rounded-full bg-lime-300 shadow-[0_0_14px_rgba(190,242,100,0.85)]" />
            Ingeniería · Energía · Proyectos
          </div>
          <h1 className="max-w-4xl text-[clamp(3.2rem,8vw,8rem)] font-semibold leading-[0.91] tracking-[-0.075em] text-white drop-shadow-lg">
            {config?.hero_titulo || "Ideas grandes. Obras que perduran."}
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-7 text-white/80 drop-shadow sm:text-lg sm:leading-8">
            {config?.hero_subtitulo ||
              "Transformamos retos complejos en proyectos sólidos, seguros y preparados para lo que viene."}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Button
              asChild
              size="lg"
              className="h-12 rounded-full bg-lime-300 px-6 text-[#14211c] shadow-lg shadow-black/20 hover:bg-lime-200"
            >
              <Link to="/contacto">
                {config?.hero_texto_boton || "Conversemos"}
                <ArrowUpRight data-icon="inline-end" />
              </Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="h-12 rounded-full border-white/35 bg-white/10 px-6 text-white backdrop-blur-md hover:bg-white/20 hover:text-white"
            >
              {whatsapp ? (
                <a
                  href={`https://wa.me/${whatsapp}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  <MessageCircle data-icon="inline-start" />
                  WhatsApp
                </a>
              ) : (
                <Link to="/contacto">
                  <MessageCircle data-icon="inline-start" />
                  Escríbenos
                </Link>
              )}
            </Button>
          </div>
        </div>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-white/15 bg-white/15 shadow-2xl shadow-black/10 backdrop-blur-xl sm:mt-20 sm:grid-cols-3">
          {[
            {
              icon: ShieldCheck,
              title: "Seguridad primero",
              text: "Cuidamos a las personas y el proceso.",
            },
            {
              icon: Zap,
              title: "Precisión técnica",
              text: "Experiencia aplicada a cada desafío.",
            },
            {
              icon: ArrowUpRight,
              title: "De inicio a entrega",
              text: "Un equipo presente en cada etapa.",
            },
          ].map(({ icon: Icon, title, text }, index) => (
            <ScrollReveal key={title} delay={index * 90} direction="up">
            <div
              className="flex items-center gap-4 bg-[#10251b]/55 px-5 py-5 sm:px-6"
            >
              <span className="grid size-10 shrink-0 place-items-center rounded-full border border-lime-200/30 bg-lime-200/10 text-lime-200">
                <Icon className="size-4" />
              </span>
              <div>
                <p className="text-sm font-semibold text-white">{title}</p>
                <p className="mt-1 text-xs leading-5 text-white/65">{text}</p>
              </div>
            </div>
            </ScrollReveal>
          ))}
        </div>

        <a
          href="#servicios"
          className="mt-7 inline-flex w-fit items-center gap-3 text-xs font-semibold uppercase tracking-[0.2em] text-white/70 transition hover:text-lime-200"
        >
          Descubre lo que hacemos
          <ArrowDown className="size-4 animate-bounce" />
        </a>
      </div>
      <div className="pointer-events-none absolute bottom-12 right-10 hidden rotate-90 items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.25em] text-white/50 xl:flex">
        <span className="h-px w-12 bg-lime-300/70" />
        Ingeniería con propósito
      </div>
    </section>
  );
}
