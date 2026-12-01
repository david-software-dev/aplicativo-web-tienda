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

export class Administrador {
  idAdministrador = null;
  estadoAcceso = null;

  // La respuesta de Postgres es interna. La operación del UML devuelve un booleano.
  async iniciarSesion(usuario, contrasena) {
    this.idAdministrador = null;
    this.estadoAcceso = null;

    const resultado = await consultarSupabase("rpc/iniciarSesion", {
      method: "POST",
      body: JSON.stringify({ usuario, contrasena }),
    });

    this.estadoAcceso = resultado.estado;
    if (resultado.estado !== "correcto" || !Number.isInteger(resultado.idAdministrador)) {
      return false;
    }

    this.idAdministrador = resultado.idAdministrador;
    return true;
  }

  // La operación del UML delega el cierre de sesión en Auth.js.
  async cerrarSesion() {
    const { signOut } = await import("@/auth");
    await signOut({ redirect: false });
    this.idAdministrador = null;
    this.estadoAcceso = null;
  }

  // Cada acceso al panel comprueba que la cuenta sigue activa y solo lee los datos que muestra la vista.
  static async consultarActivo(idAdministrador) {
    const consulta = new URLSearchParams({
      select: "idAdministrador,nombreCompleto",
      idAdministrador: "eq." + idAdministrador,
      eliminado: "eq.false",
    });
    const [administrador] = await consultarSupabase("Administrador?" + consulta);
    return administrador ?? null;
  }
}
