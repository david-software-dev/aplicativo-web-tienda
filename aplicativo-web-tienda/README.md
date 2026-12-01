# Tienda

Login administrativo y dashboard visual en Next.js, React, JavaScript y Tailwind CSS.

## Configuración local

Edita `.env.local`. En el proyecto existente, la URL de Tienda Desarrollo y el secreto de sesión se prepararon localmente. Completa `SUPABASE_SECRET_KEY` con una clave secreta `sb_secret_…` del proyecto.

En una copia nueva, duplica `.env.example` como `.env.local` y completa las variables. Git excluye `.env.local`.

| Variable | Uso |
| --- | --- |
| `SUPABASE_URL` | URL del proyecto que almacena `Administrador`. |
| `SUPABASE_SECRET_KEY` | Clave que el servidor de Next usa para consultar la base. |
| `AUTH_SECRET` | Secreto de Auth.js para proteger la sesión. Puedes generarlo localmente con `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`. |

Ejecuta `npm ci` y `npm run dev`. Reinicia el servidor después de editar las variables.

## Flujo de acceso

1. `VistaAcceso` envía el formulario al controlador de Next. El controlador valida la entrada y llama al proveedor `Credentials` de Auth.js.
2. El proveedor llama a `Administrador.iniciarSesion(usuario, contrasena)`, que devuelve un booleano según el UML. En Supabase, la función de Postgres comprueba el hash y actualiza los intentos en una sola transacción.
3. Auth.js crea y lee la sesión. La ruta `/dashboard` comprueba también que la cuenta de la tabla `Administrador` sigue activa.
4. `Administrador.cerrarSesion()` delega el cierre a Auth.js, y el controlador redirige al formulario.

La tabla `Administrador` conserva los diez campos del MER. Tienda Desarrollo ya tiene aplicado el SQL de `supabase/administrador.sql`. Si usas una base nueva, ejecuta ese archivo una vez.

## Primera cuenta

Provisiona un administrador autorizado en la tabla `Administrador`. Guarda un hash bcrypt de costo 12 en `contrasenaCifrada` y usa una contraseña de hasta 72 bytes. El formulario solicita el valor de `nombreUsuario` y la contraseña original.

