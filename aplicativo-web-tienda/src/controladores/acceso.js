"use server";

import { AuthError, CredentialsSignin } from "next-auth";
import { redirect } from "next/navigation";
import { signIn } from "@/auth";
import { Administrador } from "@/modelos/Administrador";
import { consultarActivo } from "@/modelos/consultasAdministrador";
import { leerSesion } from "./sesion";

export async function obtenerAdministradorDeSesion() {
  const idAdministrador = await leerSesion();
  if (idAdministrador === null) return null;

  return consultarActivo(idAdministrador);
}

export async function iniciarSesion(_estado, formulario) {
  const usuario = String(formulario.get("usuario") ?? "").trim();
  const contrasena = String(formulario.get("contrasena") ?? "");
  if (!usuario || !contrasena.trim()) return { error: "Complete los campos obligatorios", usuario };
  if (usuario.length > 100 || Buffer.byteLength(contrasena) > 72) {
    return { error: "Usuario o contraseña incorrectos", usuario: usuario.slice(0, 100) };
  }

  try {
    await signIn("credentials", { usuario, contrasena, redirect: false });
  } catch (error) {
    if (error instanceof CredentialsSignin && error.code === "acceso_bloqueado") {
      return { error: "Acceso bloqueado temporalmente. Intente de nuevo en 15 minutos.", usuario };
    }
    if (error instanceof AuthError && error.type === "CredentialsSignin") {
      return { error: "Usuario o contraseña incorrectos", usuario };
    }
    return { error: "El servicio de acceso no está disponible. Intente más tarde.", usuario };
  }
  redirect("/dashboard?bienvenida=1");
}

export async function cerrarSesion() {
  const administrador = new Administrador();
  await administrador.cerrarSesion();
  redirect("/");
}

