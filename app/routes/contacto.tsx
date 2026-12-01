import { useActionData, useNavigation } from "react-router";
import type { Route } from "./+types/contacto";
import { ContactoLanding } from "~/contacto/componentes/ContactoLanding";
import {
  API_URL,
  fetchApi,
  type ConfiguracionSitio,
} from "~/lib/api";

export function meta() {
  return [
    { title: "Contacto | Empresa Corporativa" },
    {
      name: "description",
      content: "Escríbenos para cotizar tu proyecto o consulta.",
    },
  ];
}

export async function loader() {
  const config = await fetchApi<ConfiguracionSitio | null>(
    "/configuracion",
  ).catch(() => null);
  return { config };
}

export async function action({ request }: Route.ActionArgs) {
  const formData = await request.formData();
  const payload = Object.fromEntries(formData);

  const res = await fetch(`${API_URL}/contacto`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
    },
    body: JSON.stringify(payload),
  });

  const data = await res.json();
  if (!res.ok) {
    return {
      ok: false as const,
      error: data.message || "Revisa los campos ingresados.",
    };
  }

  return { ok: true as const, mensaje: data.mensaje };
}

export default function ContactoPage({ loaderData }: Route.ComponentProps) {
  const actionData = useActionData<typeof action>();
  const navigation = useNavigation();

  return (
    <ContactoLanding
      config={loaderData.config}
      actionData={actionData}
      enviando={navigation.state === "submitting"}
    />
  );
}
