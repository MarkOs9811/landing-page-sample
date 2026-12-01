import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router";
import {
  ArrowUp,
  ArrowUpRight,
  Building2,
  Menu,
  MessageCircle,
  X,
} from "lucide-react";
import type { Route } from "./+types/_layout";
import { fetchApi, type ConfiguracionSitio } from "~/lib/api";
import { Button } from "~/components/ui/button";
import { SiteFooter } from "~/components/SiteFooter";

export async function loader() {
  const config = await fetchApi<ConfiguracionSitio | null>(
    "/configuracion",
  ).catch(() => null);
  return { config };
}

const NAV_ITEMS = [
  { to: "/", label: "Inicio" },
  { to: "/nosotros", label: "Nosotros" },
  { to: "/servicios", label: "Rubro y Servicios" },
  { to: "/certificaciones", label: "Certificaciones" },
  { to: "/proyectos", label: "Proyectos" },
  { to: "/noticias", label: "Noticias" },
  { to: "/contacto", label: "Contacto" },
];

export default function MainLayout({ loaderData }: Route.ComponentProps) {
  const config = loaderData?.config ?? null;
  const whatsappLimpio = config?.whatsapp?.replace(/\D/g, "");
  const [menuAbierto, setMenuAbierto] = useState(false);
  const [desplazado, setDesplazado] = useState(false);
  const { pathname } = useLocation();
  const esPortada = pathname === "/";

  useEffect(() => {
    const actualizarDesplazamiento = () => {
      setDesplazado(window.scrollY > 24);
    };

    actualizarDesplazamiento();
    window.addEventListener("scroll", actualizarDesplazamiento, {
      passive: true,
    });

    return () => window.removeEventListener("scroll", actualizarDesplazamiento);
  }, []);

  const volverArriba = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col bg-stone-50 text-emerald-950 selection:bg-lime-300 selection:text-emerald-950">
      <header
        className={`sticky top-0 z-40 text-white transition-all duration-300 ${
          esPortada ? "-mb-19" : ""
        } ${
          desplazado
            ? "border-b border-white/10 bg-emerald-950/80 shadow-lg shadow-emerald-950/15 backdrop-blur-xl"
            : esPortada
              ? "border-b border-transparent bg-transparent shadow-none"
              : "border-b border-white/10 bg-emerald-950/95 shadow-lg shadow-emerald-950/15 backdrop-blur-xl"
        }`}
      >
        <div className="mx-auto flex h-19 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:px-12">
          <Link
            to="/"
            className="flex min-w-0 items-center gap-3 text-lg font-bold"
            onClick={() => setMenuAbierto(false)}
          >
            {config?.logo_url ? (
              <img
                src={config.logo_url}
                alt={config.nombre_empresa}
                className="h-10 w-auto object-contain"
              />
            ) : (
              <>
                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-lime-300 text-lime-300">
                  <Building2 className="size-5" />
                </span>
                <span className="truncate text-sm font-bold uppercase tracking-wide sm:text-base">
                  {config?.nombre_empresa || "Empresa Corporativa"}
                </span>
              </>
            )}
          </Link>

          <nav className="hidden items-center gap-5 xl:flex xl:gap-6">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  isActive
                    ? "text-xs font-bold uppercase tracking-wider text-lime-300"
                    : "text-xs font-semibold uppercase tracking-wider text-slate-300 transition-colors hover:text-white"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/contacto"
            className="hidden items-center gap-2 rounded-full bg-lime-300 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-emerald-950 transition hover:bg-lime-200 xl:inline-flex"
          >
            Cotizar <ArrowUpRight className="size-4" />
          </Link>

          <button
            type="button"
            aria-label={menuAbierto ? "Cerrar menú" : "Abrir menú"}
            aria-expanded={menuAbierto}
            onClick={() => setMenuAbierto(!menuAbierto)}
            className="inline-flex size-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:bg-white/10 xl:hidden"
          >
            {menuAbierto ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>

        {menuAbierto && (
          <nav className="border-t border-white/10 bg-emerald-950 px-5 py-3 sm:px-8 xl:hidden">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                onClick={() => setMenuAbierto(false)}
                className={({ isActive }) =>
                  `block border-b border-white/5 py-3 text-sm font-semibold ${
                    isActive ? "text-lime-300" : "text-slate-200"
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contacto"
              onClick={() => setMenuAbierto(false)}
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-lime-300 px-4 py-3 text-sm font-bold text-emerald-950"
            >
              Cotizar un proyecto <ArrowUpRight className="size-4" />
            </Link>
          </nav>
        )}
      </header>

      <main className="relative flex-1 bg-radial from-emerald-900/5 via-stone-50 to-stone-100/80">
        <Outlet context={{ config }} />
      </main>

      <SiteFooter config={config} />

      {/* Contenedor flotante inferior derecho: Volver arriba + WhatsApp */}
      <div className="fixed right-5 bottom-5 z-50 flex flex-col items-end gap-3">
        <button
          type="button"
          onClick={volverArriba}
          aria-label="Volver al inicio de la página"
          title="Volver arriba"
          className={`grid size-11 place-items-center rounded-full border border-emerald-900/15 bg-emerald-950/90 text-lime-300 shadow-lg shadow-emerald-950/25 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-emerald-900 hover:text-lime-200 ${
            desplazado
              ? "translate-y-0 opacity-100"
              : "pointer-events-none translate-y-3 opacity-0"
          }`}
        >
          <ArrowUp className="size-5" />
        </button>

        <Button
          asChild
          className="h-12 rounded-full bg-lime-300 px-5 text-sm font-semibold text-emerald-950 shadow-xl shadow-emerald-950/20 transition hover:-translate-y-0.5 hover:bg-lime-200"
        >
          {whatsappLimpio ? (
            <a
              href={`https://wa.me/${whatsappLimpio}`}
              target="_blank"
              rel="noreferrer"
              aria-label="Contactar por WhatsApp"
            >
              <MessageCircle className="size-5" />
              WhatsApp
            </a>
          ) : (
            <Link to="/contacto" aria-label="Ir a contacto">
              <MessageCircle className="size-5" />
              Hablemos
            </Link>
          )}
        </Button>
      </div>
    </div>
  );
}
