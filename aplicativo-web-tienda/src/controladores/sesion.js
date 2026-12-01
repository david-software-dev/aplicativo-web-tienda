import { auth } from "@/auth";

export async function leerSesion() {
  const sesion = await auth();
  const idAdministrador = Number(sesion?.user?.id);
  return Number.isSafeInteger(idAdministrador) && idAdministrador > 0 ? idAdministrador : null;
}

