# 🏠 Birbnb - Plataforma de Reservas de Alojamientos

**Trabajo Práctico Integrador - DDS UTN 1C 2025**

---

## 📌 Descripción del Proyecto

Birbnb es una plataforma de reservas de alojamientos temporales desarrollada como parte del Trabajo Práctico Integrador de la materia Diseño de Sistemas (DDS) en UTN FRBA (1C 2025). 

Permite a anfitriones publicar inmuebles y a huéspedes buscar, filtrar y reservar alojamientos, con un sistema completo de notificaciones, gestión de reservas y despliegue en la nube.

---

## 📁 Estructura del Proyecto

```
monorepo/
└── apps/
    ├── backend/       # Backend: Node.js + Express + MongoDB + Jest + Swagger
    └── frontend/      # Frontend: Next.js + React + Axios + Cypress
```

---

## 🧪 Funcionalidades Implementadas

- ✔️ Gestión de usuarios, anfitriones y huéspedes. 
- ✔️ Publicación y visualización de alojamientos con filtros.
- ✔️ Sistema de reservas: crear, modificar, cancelar.
- ✔️ Notificaciones automáticas para reservas, confirmaciones y cancelaciones.
- ✔️ Test unitarios en capa de servicios y test de integración en controladores.
- ✔️ Test E2E con Cypress en el frontend.
- ✔️ Despliegue en Render (backend) y Netlify (frontend).

---

## 🛠️ Tecnologías Utilizadas

**Frontend**
- Next.js
- React
- Axios
- Cypress (E2E)
- Tailwind CSS

**Backend**
- Node.js
- Express.js
- MongoDB (Atlas)
- Jest (unit testing)
- Supertest (integration testing)
- Swagger (documentación de APIs)

**Despliegue**
- Render (backend)
- Netlify (frontend)
- GitHub (versionado)

---

## 🚀 Despliegue del Proyecto

1. El repositorio se organiza como monorepo bajo la carpeta `apps/`.
2. Para desplegar el backend por primera vez:
   - Usar Render y apuntar a `apps/backend`.
   - Cargar variables de entorno requeridas.
3. Para desplegar el frontend:
   - Usar Netlify y apuntar a `apps/frontend`.
   - Cargar `NEXT_PUBLIC_API_URL` con la URL del backend en Render.
4. Cada nuevo push a `apps/backend` o `apps/frontend` vuelve a desplegar automáticamente.

---

## 🔐 Variables de Entorno

### apps/backend/.env.example
```
PORT=10000
MONGO_URL=mongodb+srv://<usuario>:<password>@cluster.mongodb.net/miDB
JWT_SECRET=clave-secreta
FRONTEND_URL=https://mi-frontend.netlify.app
```

### apps/frontend/.env.local.example
```
NEXT_PUBLIC_API_URL=https://mi-backend.onrender.com
```

---

## ✅ Estado del Proyecto

Todas las funcionalidades requeridas en las 4 entregas fueron implementadas y desplegadas con éxito.  
El sistema está listo para ser evaluado, probado y utilizado en producción.
