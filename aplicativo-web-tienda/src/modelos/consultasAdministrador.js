// El modelo se usa desde el servidor de Next. La clave autentica al servidor ante Supabase.
async function consultarSupabase(ruta, opciones = {}) {
  const url = process.env.SUPABASE_URL;
  const clave = process.env.SUPABASE_SECRET_KEY;
  if (!url || !clave) throw new Error("Falta la configuración de Supabase.");

  const respuesta = await fetch(new URL("/rest/v1/" + ruta, url), {
    ...opciones,
    cache: "no-store",
    headers: { apikey: clave, "Content-Type": "application/json" },
  });
  if (!respuesta.ok) throw new Error("No se pudo consultar Supabase.");
  return respuesta.json();
}

export function validarCredenciales(usuario, contrasena) {
  return consultarSupabase("rpc/iniciarSesion", {
    method: "POST",
    body: JSON.stringify({ usuario, contrasena }),
  });
}

// Lee los datos del panel solo si la cuenta sigue activa.
export async function consultarActivo(idAdministrador) {
  const consulta = new URLSearchParams({
    select: "idAdministrador,nombreCompleto",
    idAdministrador: "eq." + idAdministrador,
    eliminado: "eq.false",
  });
  const [administrador] = await consultarSupabase("Administrador?" + consulta);
  return administrador ?? null;
}
