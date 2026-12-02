import { redirect } from "next/navigation";
import { obtenerAdministradorDeSesion } from "@/controladores/acceso";
import { VistaAcceso } from "@/vistas/VistaAcceso";

export default async function Inicio({ searchParams }) {
  if (await obtenerAdministradorDeSesion()) redirect("/dashboard");
  const { acceso } = await searchParams;
  return <VistaAcceso accesoRequerido={acceso === "requerido"} />;
}
