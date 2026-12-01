import { ArrowUpRight, Building2, Mail, MapPin, Phone } from "lucide-react";
import type { SVGProps } from "react";
import { Link } from "react-router";
import { Button } from "~/components/ui/button";
import { ScrollReveal } from "~/components/ScrollReveal";
import type { ConfiguracionSitio } from "~/lib/api";

interface SiteFooterProps {
  config: ConfiguracionSitio | null;
}

const FOOTER_LINKS = [
  { to: "/nosotros", label: "Nosotros" },
  { to: "/servicios", label: "Servicios" },
  { to: "/proyectos", label: "Proyectos" },
  { to: "/certificaciones", label: "Certificaciones" },
  { to: "/noticias", label: "Noticias" },
  { to: "/contacto", label: "Contacto" },
];

function LinkedinIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

export function SiteFooter({ config }: SiteFooterProps) {
  const nombreEmpresa = config?.nombre_empresa || "Empresa Corporativa";
  const redesSociales = [
    { href: config?.linkedin_url, label: "LinkedIn", icon: LinkedinIcon },
    { href: config?.instagram_url, label: "Instagram", icon: InstagramIcon },
    { href: config?.facebook_url, label: "Facebook", icon: FacebookIcon },
  ];

  return (
    <footer className="relative isolate overflow-hidden bg-[#101a15] text-white">
      <div className="pointer-events-none absolute -right-36 -top-40 -z-10 size-136 rounded-full bg-emerald-500/10 blur-3xl" />

      <div className="mx-auto max-w-7xl px-5 pt-12 sm:px-8 sm:pt-16 lg:px-12">
        <ScrollReveal className="flex flex-col justify-between gap-7 rounded-[1.75rem] bg-lime-300 p-7 text-[#14211c] sm:p-9 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-[10px] font-bold uppercase tracking-[0.22em] text-emerald-950/65">
              El próximo proyecto empieza con una conversación
            </p>
            <h2 className="mt-3 text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl">
              Hagamos algo que valga la pena.
            </h2>
          </div>
          <Button
            asChild
            size="lg"
            className="h-12 shrink-0 rounded-full bg-[#14211c] px-6 text-white hover:bg-[#234333]"
          >
            <Link to="/contacto">
              Hablemos <ArrowUpRight data-icon="inline-end" />
            </Link>
          </Button>
        </ScrollReveal>

        <ScrollReveal
          delay={100}
          className="grid gap-12 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.8fr_1fr] lg:py-16"
        >
          <div>
            <Link to="/" className="inline-flex items-center gap-3">
              {config?.logo_url ? (
                <img
                  src={config.logo_url}
                  alt={nombreEmpresa}
                  className="h-10 max-w-48 object-contain object-left"
                  loading="lazy"
                />
              ) : (
                <>
                  <span className="grid size-11 place-items-center rounded-full border border-lime-300/50 text-lime-300">
                    <Building2 className="size-5" />
                  </span>
                  <span className="text-sm font-bold uppercase tracking-[0.12em] text-white">
                    {nombreEmpresa}
                  </span>
                </>
              )}
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-6 text-white/55">
              Ingeniería, energía y proyectos con la mirada puesta en las
              personas, el entorno y los resultados que perduran.
            </p>
            {redesSociales.some(({ href }) => href) && (
              <div className="mt-6 flex items-center gap-2">
                {redesSociales.map(({ href, label, icon: Icon }) =>
                  href ? (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Visítanos en ${label}`}
                      className="grid size-10 place-items-center rounded-full border border-white/10 text-white/70 transition hover:border-lime-300/50 hover:bg-lime-300/10 hover:text-lime-200"
                    >
                      <Icon className="size-4" />
                    </a>
                  ) : null,
                )}
              </div>
            )}
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-300">
              Explora
            </p>
            <nav
              aria-label="Enlaces del pie de página"
              className="mt-5 grid gap-3"
            >
              {FOOTER_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="w-fit text-sm text-white/65 transition hover:text-lime-200"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-lime-300">
              Conversemos
            </p>
            <div className="mt-5 grid gap-4">
              {config?.correo_contacto && (
                <a
                  href={`mailto:${config.correo_contacto}`}
                  className="group flex items-start gap-3 text-sm text-white/65 transition hover:text-lime-200"
                >
                  <Mail className="mt-0.5 size-4 shrink-0 text-lime-300" />
                  <span className="break-all">{config.correo_contacto}</span>
                  <ArrowUpRight className="mt-0.5 size-3.5 shrink-0 opacity-0 transition group-hover:opacity-100" />
                </a>
              )}
              {config?.telefono && (
                <a
                  href={`tel:${config.telefono}`}
                  className="flex items-center gap-3 text-sm text-white/65 transition hover:text-lime-200"
                >
                  <Phone className="size-4 shrink-0 text-lime-300" />
                  {config.telefono}
                </a>
              )}
              {config?.direccion && (
                <p className="flex items-start gap-3 text-sm leading-6 text-white/65">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-lime-300" />
                  {config.direccion}
                </p>
              )}
              {!config?.correo_contacto &&
                !config?.telefono &&
                !config?.direccion && (
                  <p className="text-sm leading-6 text-white/55">
                    Escríbenos y cuéntanos cómo podemos ayudarte.
                  </p>
                )}
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal
          delay={150}
          className="flex flex-col gap-3 border-t border-white/10 py-6 text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between"
        >
          <p>
            © {new Date().getFullYear()} {nombreEmpresa}. Todos los derechos
            reservados.
          </p>
          <Link
            to="/contacto"
            className="inline-flex w-fit items-center gap-1.5 transition hover:text-lime-200"
          >
            Hablemos de tu próximo proyecto
            <ArrowUpRight className="size-3.5" />
          </Link>
        </ScrollReveal>
      </div>
    </footer>
  );
}
