"use client";

import { useActionState, useState } from "react";
import { iniciarSesion } from "@/controladores/acceso";

export function VistaAcceso({ accesoRequerido }) {
  const [estado, enviar, enviando] = useActionState(iniciarSesion, {});
  const [visible, mostrar] = useState(false);

  return (
    <main className="acceso">
      <section className="portada" aria-labelledby="marca">
        <div className="marca"><span aria-hidden="true">T</span><p id="marca">Tienda <small>ADMINISTRACIÓN</small></p></div>
        <div className="portada-texto">
          <h2>Tu tienda,<br />en orden<span>.</span></h2>
          <p>Inventario, pedidos y caja en un mismo lugar.</p>
        </div>
        <div className="portada-pie" aria-hidden="true"><span /> Inventario <span /> Pedidos <span /> Caja</div>
      </section>
      <section className="zona-formulario" aria-labelledby="titulo-acceso">
        <div className="formulario">
          <h1 id="titulo-acceso">Iniciar sesión</h1>
          <p>Ingresa con tu cuenta de administración.</p>
          {accesoRequerido && !estado.error && <p role="status">Inicia sesión para acceder al panel administrativo.</p>}
          <form action={enviar}>
            <label htmlFor="usuario">Nombre de usuario</label>
            <input id="usuario" name="usuario" autoComplete="username" defaultValue={estado.usuario} maxLength={100} required />
            <label htmlFor="contrasena">Contraseña</label>
            <div className="campo-contrasena">
              <input id="contrasena" name="contrasena" type={visible ? "text" : "password"} autoComplete="current-password" required />
              <button type="button" onClick={() => mostrar(!visible)} aria-controls="contrasena">{visible ? "Ocultar" : "Mostrar"}</button>
            </div>
            {estado.error && <p className="error-acceso" role="alert">{estado.error}</p>}
            <button className="boton-principal" disabled={enviando}>{enviando ? "Validando…" : "Ingresar"} <span aria-hidden="true">→</span></button>
          </form>
        </div>
      </section>
    </main>
  );
}

