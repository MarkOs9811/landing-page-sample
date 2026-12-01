import { ArrowUpRight, MessageCircle } from "lucide-react";
import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { ScrollReveal } from "~/components/ScrollReveal";
import type { ConfiguracionSitio } from "~/lib/api";

interface HomeContactProps {
  config: ConfiguracionSitio | null;
}

export function HomeContact({ config }: HomeContactProps) {
  const whatsapp = config?.whatsapp?.replace(/\D/g, "");

  return (
    <section className="bg-lime-300 px-5 py-16 sm:px-8 sm:py-20">
      <ScrollReveal className="mx-auto flex max-w-7xl flex-col justify-between gap-8 md:flex-row md:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-emerald-950/70">
            El siguiente paso empieza aquí
          </p>
          <h2 className="mt-3 max-w-3xl text-4xl font-semibold leading-tight tracking-tighter text-emerald-950 sm:text-5xl">
            ¿Tienes un desafío? Hablemos de cómo resolverlo.
          </h2>
        </div>

        <div className="flex shrink-0 flex-wrap gap-3">
          <Button
            asChild
            size="lg"
            className="h-12 rounded-full bg-emerald-950 px-6 text-white hover:bg-emerald-900"
          >
            <Link to="/contacto">
              Cotizar un proyecto <ArrowUpRight data-icon="inline-end" />
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            size="lg"
            className="h-12 rounded-full border-emerald-950/20 bg-lime-200/70 px-5 text-emerald-950 hover:bg-lime-100"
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
      </ScrollReveal>
    </section>
  );
}
