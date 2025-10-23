# 🧠 Backend - BRM Desarrollador

Proyecto backend desarrollado en **Node.js + Express** con base de datos **PostgreSQL (dockerizada)**.  
Incluye autenticación JWT, manejo de roles (admin / client), endpoints para productos, órdenes e historial de compras, y documentación generada con **apiDoc**.

---

## 🚀 Características principales

- 🔐 Autenticación con JWT (login / register)
- 👥 Roles de usuario (`admin`, `client`)
- 📦 CRUD completo de productos
- 🛒 Gestión de órdenes de compra
- 📜 Historial de productos comprados por usuario
- 🧰 Base de datos PostgreSQL con Sequelize ORM
- 🐳 Integración lista con Docker
- 📘 Documentación de API con [apiDoc](https://apidocjs.com)

---

## 🧩 Estructura del proyecto

```
src/
 ├── config/
 │   └── database.js          # Configuración de conexión a PostgreSQL
 ├── controllers/             # Lógica de negocio
 │   ├── auth.controller.js
 │   ├── orders.controller.js
 │   ├── products.controller.js
 │   └── users.controller.js
 ├── middlewares/
 │   └── auth.middleware.js   # Autenticación y roles
 ├── models/
 │   ├── index.js            # Modelos Sequelize
 │   ├── User.js
 │   ├── Product.js
 │   ├── Order.js
 │   └── OrderProduct.js
 ├── routes/                  # Rutas y documentación apiDoc
 │   ├── auth.routes.js
 │   ├── products.routes.js
 │   ├── orders.routes.js
 │   └── history.routes.js
 ├── app.js                   # Configuración de express, uso de rutas, puerto
 ├── index.js                 # Punto de entrada de la aplicación
 └── apidoc/                  # Documentación generada automáticamente
```

---

## ⚙️ Requisitos previos

- [Node.js 20+](https://nodejs.org/)
- [Docker](https://www.docker.com/)
- [npm](https://www.npmjs.com/)

---

## 🐳 Configuración con Docker

### 1️⃣ Crea un archivo `.env` en la raíz del proyecto:

```env
PORT=3000
JWT_SECRET=supersecretkey
DB_HOST=db
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=brm_db
```

### 2️⃣ Crea el contenedor de PostgreSQL

```bash
docker-compose up -d
```

> Este comando creará la base de datos `brm_db` automáticamente y la expondrá en el puerto `5432`.

---

## 🧠 Instalación y ejecución local

### 1️⃣ Instala dependencias

```bash
npm install
```

### 2️⃣ Ejecuta la app en modo desarrollo

```bash
npm run dev
```

> Por defecto, la API se ejecutará en `http://localhost:3000`

---

## 📚 Endpoints principales

| Módulo      | Método | Ruta              | Descripción |
|--------------|--------|------------------|--------------|
| **Auth**     | POST   | `/auth/register` | Registrar un nuevo usuario |
|              | POST   | `/auth/login`    | Iniciar sesión |
| **Products** | GET    | `/products`      | Listar productos |
|              | POST   | `/products`      | Crear producto *(admin)* |
|              | PUT    | `/products/:id`  | Actualizar producto *(admin)* |
|              | DELETE | `/products/:id`  | Eliminar producto *(admin)* |
| **Orders**   | GET    | `/orders`        | Ver órdenes del usuario |
|              | GET    | `/orders/:id`    | Ver detalle de una orden |
|              | POST   | `/orders`        | Crear una nueva orden |
| **History**  | GET    | `/history`       | Ver historial de productos comprados |

---

## 📘 Documentación de API

El proyecto usa **apiDoc** para documentar todos los endpoints.

### Generar la documentación:
```bash
npm run docs
```

### Ver la documentación:
Abre el archivo:
```
apidoc/index.html
```

O si quieres servirla desde Express:

```js
import express from 'express';
import path from 'path';
app.use('/docs', express.static(path.resolve('apidoc')));
```

Luego entra en:
> http://localhost:3000/docs

---

## 🧰 Scripts útiles

| Script | Descripción |
|--------|--------------|
| `npm run dev` | Ejecuta el servidor en modo desarrollo |
| `npm run start` | Ejecuta la app en modo producción |
| `npm run docs` | Genera la documentación de la API |

---

## 🧱 Base de datos

El ORM usado es **Sequelize**.  
Los modelos principales son:

- **User**: `id`, `email`, `name`, `password`, `role`
- **Product**: `id`, `name`, `batchNumber`, `price`, `stock`, `dateAd`
- **Order**: `id`, `userId`, `purchaseDate`, `total`
- **OrderProduct** (tabla intermedia): `orderId`, `productId`, `quantity`, `price`

Relaciones:
- Un **User** tiene muchas **Orders**
- Una **Order** pertenece a un **User**
- Una **Order** tiene muchos **Products** (N:M mediante OrderProduct)

---

## 🧑‍💻 Autor

**Katherine Lezama**  
Desarrolladora Backend — Node.js | PostgreSQL | Docker  
📧 [lezamakatherine@gmail.com](mailto:lezamakatherine@gmail.com)

---

## 🪪 Licencia

Este proyecto está bajo la licencia MIT — libre para uso y modificación.
