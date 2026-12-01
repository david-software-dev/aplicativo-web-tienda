import { redirect } from "next/navigation";
import { leerSesion } from "@/controladores/sesion";
import { Administrador } from "@/modelos/Administrador";
import { VistaDashboard } from "@/vistas/VistaDashboard";

export default async function Dashboard({ searchParams }) {
  // La ruta es privada incluso cuando se abre directamente desde la barra de direcciones.
  const id = await leerSesion();
  if (!id) redirect("/?acceso=requerido");
  const administrador = await Administrador.consultarActivo(id);
  if (!administrador) redirect("/?acceso=requerido");
  const { bienvenida } = await searchParams;
  return <VistaDashboard administrador={administrador} bienvenida={bienvenida === "1"} />;
}
