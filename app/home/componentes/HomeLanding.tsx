import type {
  Certificacion,
  ConfiguracionSitio,
  Noticia,
  Proyecto,
  Servicio,
} from "~/lib/api";
import { AboutPreview } from "./AboutPreview";
import { HomeContact } from "./HomeContact";
import { HomeHero } from "./HomeHero";
import { NewsPreview } from "./NewsPreview";
import { ProjectsPreview } from "./ProjectsPreview";
import { ServicesPreview } from "./ServicesPreview";
import { TrustPreview } from "./TrustPreview";

interface HomeLandingProps {
  config: ConfiguracionSitio | null;
  servicios: Servicio[];
  proyectos: Proyecto[];
  noticias: Noticia[];
  certificaciones: Certificacion[];
}

export function HomeLanding({
  config,
  servicios,
  proyectos,
  noticias,
  certificaciones,
}: HomeLandingProps) {
  return (
    <>
      <HomeHero config={config} />
      <AboutPreview config={config} />
      <ServicesPreview servicios={servicios} />
      <ProjectsPreview proyectos={proyectos} />
      <TrustPreview certificaciones={certificaciones} />
      <NewsPreview noticias={noticias} />
      <HomeContact config={config} />
    </>
  );
}
