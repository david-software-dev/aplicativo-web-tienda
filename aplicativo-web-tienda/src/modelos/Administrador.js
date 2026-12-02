import { validarCredenciales } from "./consultasAdministrador";

export class Administrador {
  idAdministrador = null;
  estadoAcceso = null;

  // La respuesta de Postgres es interna. La operación del UML devuelve un booleano.
  async iniciarSesion(usuario, contrasena) {
    this.idAdministrador = null;
    this.estadoAcceso = null;

    const resultado = await validarCredenciales(usuario, contrasena);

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
}
