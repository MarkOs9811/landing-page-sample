export const API_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000/api";

export const ADMIN_URL =
  import.meta.env.VITE_ADMIN_URL || "http://127.0.0.1:8000/admin";

export interface ConfiguracionSitio {
  id: number;
  nombre_empresa: string;
  logo_url: string | null;
  hero_titulo: string;
  hero_subtitulo: string | null;
  hero_imagen_url: string | null;
  hero_texto_boton: string;
  nosotros_titulo: string;
  nosotros_descripcion: string | null;
  mision: string | null;
  vision: string | null;
  nosotros_imagen_url: string | null;
  telefono: string | null;
  whatsapp: string | null;
  correo_contacto: string | null;
  direccion: string | null;
  mapa_embed_url: string | null;
  facebook_url: string | null;
  linkedin_url: string | null;
  instagram_url: string | null;
  seo_titulo: string | null;
  seo_descripcion: string | null;
}

export interface Servicio {
  id: number;
  titulo: string;
  slug: string;
  descripcion_corta: string | null;
  contenido: string | null;
  imagen_url: string | null;
  orden: number;
}

export interface Certificacion {
  id: number;
  nombre: string;
  entidad_emisora: string | null;
  codigo: string | null;
  anio: string | null;
  imagen_url: string | null;
  archivo_pdf_url: string | null;
}

export interface Proyecto {
  id: number;
  titulo: string;
  slug: string;
  cliente: string | null;
  categoria: string | null;
  ubicacion: string | null;
  fecha_ejecucion: string | null;
  resumen: string | null;
  descripcion: string | null;
  imagen_portada_url: string | null;
  galeria_urls: string[];
  destacado: boolean;
}

export interface Noticia {
  id: number;
  titulo: string;
  slug: string;
  resumen: string | null;
  contenido: string;
  imagen_url: string | null;
  fecha_publicacion: string | null;
}

export async function fetchApi<T>(endpoint: string): Promise<T> {
  const res = await fetch(`${API_URL}${endpoint}`, {
    headers: { Accept: "application/json" },
  });

  if (!res.ok) {
    throw new Response(`Error al consultar ${endpoint}`, {
      status: res.status,
    });
  }

  return res.json();
}
