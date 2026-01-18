
# 🌐 Frontend de Sistema de Alojamientos

Este proyecto es el frontend del sistema de reservas de alojamientos, desarrollado con **Next.js** y **React**, utilizando **Tailwind CSS** para los estilos. Se conecta a un backend REST para permitir la búsqueda, visualización y reserva de alojamientos de forma interactiva y responsiva.

---

## 🚀 Tecnologías utilizadas

- **Next.js (App Router)** – Framework de React para renderizado híbrido y routing avanzado.
- **React** – Librería principal para la interfaz de usuario.
- **Tailwind CSS** – Framework de estilos utilitario, con diseño minimalista y responsivo.
- **Axios** – Cliente HTTP para comunicar con el backend.
- **Framer Motion** – Animaciones suaves en la UI.
- **Date-fns** – Manipulación de fechas en el calendario.
- **Cypress** – Pruebas end-to-end (E2E).
- **Mapas interactivos** – Uso de Leaflet u otra librería para ubicar alojamientos en el mapa.

---

## 🧩 Funcionalidades principales

- 🔍 **Búsqueda de alojamientos** con filtros avanzados: ubicación, fechas, características, precio, capacidad.
- 🗺️ **MapPicker** para seleccionar zonas geográficas.
- 🏠 **Página de detalle de alojamiento** con fotos, calendario de disponibilidad, mapa y botón de reserva.
- 📅 **Calendario interactivo** con selección de rango de fechas.
- 🔔 **Notificaciones desplegables** para los usuarios.
- 📄 **Historial de reservas** con posibilidad de cancelar o modificar.
- 👤 **Panel de anfitrión** con reservas recibidas y confirmación de estadías.

---

## 🛠️ Cómo correr este proyecto localmente

### 1. Clonar el repositorio

```bash
git clone https://github.com/ddso-utn/2025-1c-lu-sa-grupo-03.git

cd 2025-1c-lu-sa-grupo-03

cd apps

cd frontend
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

El archivo `.env.development` ya contiene los valores necesarios, pero podés asegurarte que esté correctamente configurado con:

```env
NEXT_PUBLIC_API_URL=http://localhost:3000
```

> Asegurate de que el backend esté corriendo en ese puerto.

### 4. Ejecutar el servidor de desarrollo

```bash
npm run dev
```

La app estará disponible en:  
[http://localhost:3001](http://localhost:3001)

### 5. Correr pruebas End-to-End (E2E)

```bash
npx cypress open
```
