import { redirect } from "next/navigation";
import { obtenerAdministradorDeSesion } from "@/controladores/acceso";
import { VistaDashboard } from "@/vistas/VistaDashboard";

export default async function Dashboard({ searchParams }) {
  // La ruta es privada incluso cuando se abre directamente desde la barra de direcciones.
  const administrador = await obtenerAdministradorDeSesion();
  if (!administrador) redirect("/?acceso=requerido");
  const { bienvenida } = await searchParams;
  return <VistaDashboard administrador={administrador} bienvenida={bienvenida === "1"} />;
}
