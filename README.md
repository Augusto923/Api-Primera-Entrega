📝 README — Entrega Final Proyecto Backend

🚀 Descripción

Proyecto Backend desarrollado con Node.js y Express, correspondiente a la **Entrega Final**.  
Implementa una API REST de productos y carritos utilizando **MongoDB como sistema de persistencia**, junto con vistas dinámicas en Handlebars.

Incluye paginación, filtros, ordenamiento de productos y gestión completa de carritos.  
Además, cuenta con una vista de productos en tiempo real mediante Socket.io.

---

📦 Tecnologías

- Node.js
- Express
- MongoDB
- Mongoose
- Handlebars
- Socket.io
- Bootstrap 5
- ECMAScript Modules

---

▶️ Ejecución

```bash
npm install
npm start

Servidor:
http://localhost:8080

📁 Estructura
/src
  /dao
  /models
  /routes
  /public
  /views
server.js

🛍️ API Productos — /api/products

GET / → Listado con paginación, filtros y ordenamiento

GET /:pid → Producto por ID

POST / → Crear producto

PUT /:pid → Actualizar producto

DELETE /:pid → Eliminar producto

🛒 API Carritos — /api/carts

POST / → Crear carrito

GET /:cid → Ver carrito (populate)

POST /:cid/product/:pid → Agregar producto

PUT /:cid → Reemplazar productos

PUT /:cid/products/:pid → Actualizar cantidad

DELETE /:cid/products/:pid → Eliminar producto

DELETE /:cid → Vaciar carrito

🖼️ Vistas

/products → Productos con paginación y botón “Agregar al carrito”

/products/:pid → Detalle del producto

/carts/:cid → Carrito específico

/realtimeproducts → Productos en tiempo real (extra)