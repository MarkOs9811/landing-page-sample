import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  layout("routes/_layout.tsx", [
    index("routes/home.tsx"),
    route("nosotros", "routes/nosotros.tsx"),
    route("servicios", "routes/servicios.tsx"),
    route("certificaciones", "routes/certificaciones.tsx"),
    route("proyectos", "routes/proyectos.tsx"),
    route("proyectos/:slug", "routes/proyecto-detalle.tsx"),
    route("noticias", "routes/noticias.tsx"),
    route("noticias/:slug", "routes/noticia-detalle.tsx"),
    route("contacto", "routes/contacto.tsx"),
  ]),
  route("admin", "routes/admin.tsx"),
] satisfies RouteConfig;
