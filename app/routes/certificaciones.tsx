import type { Route } from "./+types/certificaciones";
import { CertificacionesLanding } from "~/certificaciones/componentes/CertificacionesLanding";
import { fetchApi, type Certificacion } from "~/lib/api";

export function meta() {
  return [
    { title: "Certificaciones | Empresa Corporativa" },
    {
      name: "description",
      content: "Conoce nuestras certificaciones y acreditaciones.",
    },
  ];
}

export async function loader() {
  const certificaciones = await fetchApi<Certificacion[]>("/certificaciones");
  return { certificaciones };
}

export default function CertificacionesPage({
  loaderData,
}: Route.ComponentProps) {
  return (
    <CertificacionesLanding certificaciones={loaderData.certificaciones} />
  );
}
