import { cerrarSesion } from "@/controladores/acceso";

const modulos = ["Proveedores", "Categorías", "Inventario", "Pedidos", "Facturas", "Alertas", "Caja", "Gastos y beneficios", "Estadísticas", "Informes", "Usuarios"];
const indicadores = ["Beneficio bruto", "Beneficio neto", "Pedidos pendientes", "Stock por agotarse"];

export function VistaDashboard({ administrador, bienvenida }) {
  return (
    <main className="dashboard">
      <aside className="lateral" aria-label="Módulos del sistema">
        <div className="marca"><span aria-hidden="true">T</span><p>Tienda <small>ADMINISTRACIÓN</small></p></div>
        <p className="seccion-menu">Vista general</p>
        <a className="panel-activo" href="/dashboard" aria-current="page">Panel principal</a>
        <p className="seccion-menu">Módulos</p>
        <ul>{modulos.map((modulo) => <li key={modulo}>{modulo}</li>)}</ul>
      </aside>
      <section className="contenido">
        <header className="barra-panel">
          <p>Administración</p>
          <form action={cerrarSesion}><button type="submit">Cerrar sesión <span aria-hidden="true">↗</span></button></form>
        </header>
        <div className="cuerpo-panel">
          <header className="cabecera-panel">
            <h1>Panel principal</h1>
            <p>{bienvenida ? "Te damos la bienvenida, " : "Hola, "}{administrador.nombreCompleto}.</p>
          </header>
          <section className="indicadores" aria-label="Resumen de la tienda">
            {indicadores.map((titulo) => (
              <article key={titulo}><h2>{titulo}</h2><p aria-label="Sin datos">—</p></article>
            ))}
          </section>
          <div className="bloques-panel">
            <section className="tarjeta"><h2>Pedidos pendientes</h2><div className="vacio"><span aria-hidden="true">▤</span><p>Sin datos de pedidos</p></div></section>
            <section className="tarjeta"><h2>Alertas de inventario</h2><div className="vacio"><span aria-hidden="true">◇</span><p>Sin datos de alertas</p></div></section>
          </div>
        </div>
      </section>
    </main>
  );
}

