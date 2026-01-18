
# 📦 Backend de Sistema de Alojamientos

Este proyecto corresponde al backend de un sistema de reservas de alojamientos, desarrollado en Node.js utilizando Express y MongoDB. Ofrece una API REST robusta para gestionar alojamientos, reservas, usuarios, notificaciones y más, y está preparado para integrarse con un frontend desarrollado en Next.js.

---

## 🚀 Tecnologías utilizadas

- **Node.js** + **Express** – Framework principal del servidor.
- **MongoDB** + **Mongoose** – Base de datos NoSQL y ODM para modelos.
- **Swagger** – Documentación automática de la API (`/docs`).
- **Jest** – Testing unitario.
- **Dotenv** – Manejo de variables de entorno.
- **Cors, Morgan, Helmet** – Seguridad, logging y CORS.
- **Arquitectura MVC (Model-View-Controller)** – Organización modular del código.

---

## ⚙️ Funcionalidades principales

- 🔍 **Búsqueda avanzada de alojamientos** con filtros de precio, ubicación, características y disponibilidad por fechas.
- 📆 **Gestión de reservas**: crear, cancelar, modificar y consultar.
- 🔔 **Notificaciones**: diferenciación entre leídas y no leídas, sistema de alerta por acciones clave.
- 👤 **Usuarios**: soporte para huéspedes y anfitriones.
- 📄 **Documentación Swagger** en `http://localhost:3000/api-docs/#/` (al correr el backend).
- 💡 **Endpoint de salud** para monitoreo.

---

## 🧪 Tests

El backend incluye una suite de tests con Jest, cubriendo especialmente la lógica de servicios.

```bash
npm test
```

---

## 🛠️ Cómo correr este proyecto localmente

### 1. Clonar el repositorio

```bash
git clone https://github.com/ddso-utn/2025-1c-lu-sa-grupo-03.git

cd 2025-1c-lu-sa-grupo-03

cd apps

cd backend
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Renombrá el archivo `example.env` a `.env` y completá los valores necesarios:

```bash
cp example.env .env
```

Variables comunes esperadas:

- `PORT=3000`
- `MONGO_URI=<URL_de_conexión_a_MongoDB>`
- `FRONTEND_URL=http://localhost:3001`

> Podés usar MongoDB Atlas o una instancia local (`mongodb://localhost:27017/alojamientos`).

### 4. Correr el servidor

```bash
npm run dev
```

Esto iniciará el servidor en `http://localhost:3000`.

### 5. Acceder a la documentación Swagger

Ir a:  
[http://localhost:3000/api-docs/#/](http://localhost:3000/api-docs/#/)
