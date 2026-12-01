import NextAuth, { CredentialsSignin } from "next-auth";
import Credentials from "next-auth/providers/credentials";
import { Administrador } from "@/modelos/Administrador";

class AccesoBloqueado extends CredentialsSignin {
  code = "acceso_bloqueado";
}

export const { handlers, auth, signIn, signOut } = NextAuth({
  pages: { signIn: "/" },
  session: { strategy: "jwt", maxAge: 8 * 60 * 60 },
  providers: [
    Credentials({
      credentials: {
        usuario: { label: "Nombre de usuario" },
        contrasena: { label: "Contraseña", type: "password" },
      },
      async authorize(credenciales) {
        const usuario = typeof credenciales.usuario === "string" ? credenciales.usuario.trim() : "";
        const contrasena = typeof credenciales.contrasena === "string" ? credenciales.contrasena : "";
        if (!usuario || usuario.length > 100 || !contrasena.trim() || Buffer.byteLength(contrasena) > 72) {
          return null;
        }

        // Auth.js administra la sesión. El modelo aplica las reglas del UML y del MER.
        const administrador = new Administrador();
        if (await administrador.iniciarSesion(usuario, contrasena)) {
          return { id: String(administrador.idAdministrador) };
        }
        if (administrador.estadoAcceso === "bloqueado") throw new AccesoBloqueado();
        return null;
      },
    }),
  ],
  callbacks: {
    session({ session, token }) {
      session.user.id = token.sub;
      return session;
    },
  },
});

