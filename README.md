# Tareas Cloud — UAB FIT

## Descripción del Proyecto
Aplicación web colaborativa para la gestión de tareas en tiempo real. Este proyecto ha sido desarrollado como práctica académica para la asignatura de **Cloud Computing**.

## Objetivo
Demostrar la implementación de una arquitectura **PaaS (Platform as a Service)** utilizando Supabase para el backend, Realtime para la sincronización de datos y Vercel para el despliegue continuo.

## Tecnologías Usadas
- **Frontend:** HTML5, CSS3 y JavaScript Vanilla (ES6+).
- **Backend (PaaS):** Supabase (Base de datos PostgreSQL).
- **Tiempo Real:** Supabase Realtime (WebSockets via Postgres Changes).
- **Despliegue:** Vercel.
- **Control de Versiones:** GitHub.

## Estructura de Archivos
- `index.html`: Estructura principal de la aplicación.
- `style.css`: Estilos modernos y responsive.
- `app.js`: Lógica de negocio y conexión con Supabase.
- `supabase.sql`: Script de creación de tabla y políticas de seguridad.
- `.gitignore`: Archivos excluidos del repositorio.
- `README.md`: Documentación del proyecto.

## Configuración de Supabase
1. Crear un proyecto en [Supabase](https://supabase.com/).
2. Ir al **SQL Editor** y ejecutar el contenido de `supabase.sql`.
3. Ir a **Project Settings > API** y copiar la `URL` y la `anon key`.
4. Pegar estas credenciales en el archivo `app.js`.

## Ejecución Local
Simplemente abre el archivo `index.html` en cualquier navegador moderno o utiliza una extensión como *Live Server*.

## Despliegue en Vercel
1. Sube el código a un repositorio de GitHub.
2. Conecta tu cuenta de GitHub en Vercel.
3. Importa el repositorio y haz clic en **Deploy**.

## Conclusiones
El uso de modelos PaaS permite a los desarrolladores centrarse en la lógica del cliente y la experiencia de usuario, delegando la gestión de infraestructura, escalabilidad y bases de datos al proveedor de la nube.

## Mejoras Futuras
- Implementación de autenticación de usuarios.
- Categorización de tareas por etiquetas.
- Fechas de vencimiento con notificaciones.
