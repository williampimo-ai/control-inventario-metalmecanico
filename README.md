# Sistema de Control de Inventarios en Tiempo Real - Sector Metalmecánico

## 📝 Descripción del Proyecto
Sistema integral para la digitalización del control de inventarios de una empresa fabricante de herrajes y pasatapas. El proyecto reemplaza el registro manual en papel por una arquitectura full-stack desacoplada, utilizando una API REST que conecta el frontend con una base de datos relacional en la nube.

## 🌐 Despliegue en Producción
* **Frontend (Vercel):** https://control-inventario-metalmecanico.vercel.app/
* **Backend API (Render):** https://control-inventario-metalmecanico.onrender.com
* **Documentación Swagger (Render):** https://control-inventario-metalmecanico.onrender.com/api-docs/
* **Endpoint de Movimientos:** https://control-inventario-metalmecanico.onrender.com/api/v1/inventario/movimiento

## 🚀 Tecnologías Implementadas
* **Frontend:** ReactJS (con Vite y Axios para el consumo de API).
* **Backend:** Node.js con Express, Swagger (`swagger-ui-express`), CORS y `dotenv` para gestión de variables.
* **Base de Datos y Seguridad:** Supabase (PostgreSQL) con políticas de seguridad (RLS) configuradas para el manejo seguro de datos en tiempo real.
* **Despliegue:** Frontend alojado en Vercel y API REST desplegada en Render, preparada para integración con hardware de lectura de código de barras.

## 📂 Estructura del Repositorio
* `/frontend`: Interfaz de usuario dinámica.
* `/backend`: Lógica del servidor, endpoints de inventario y conexión con Supabase.
* `Propuesta_Proyecto_Informatico.pdf`: Documento técnico formal.

## ⚙️ Instrucciones de Ejecución Local
* **Configuración:** Crear archivo `.env` en `/backend` con `SUPABASE_URL` y `SUPABASE_ANON_KEY`, y en `/frontend` configurar `VITE_API_URL` apuntando al backend local o de producción.
* **Backend:** Ejecutar `node index.js` en la carpeta `/backend` (puerto local `3001`).
* **Frontend:** Ejecutar `npm run dev` en la carpeta `/frontend`.

## 🧑‍💻 Autor
William Gonzalo Pinzón Morales  
Electiva - Desarrollo de aplicaciones web  
Corporación Universitaria Iberoamericana