import { redirect } from "next/navigation";
import { leerSesion } from "@/controladores/sesion";
import { Administrador } from "@/modelos/Administrador";
import { VistaAcceso } from "@/vistas/VistaAcceso";

export default async function Inicio({ searchParams }) {
  const id = await leerSesion();
  if (id && await Administrador.consultarActivo(id)) redirect("/dashboard");
  const { acceso } = await searchParams;
  return <VistaAcceso accesoRequerido={acceso === "requerido"} />;
}
