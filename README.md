📝 README — Segunda Entrega (Versión Resumida)
🚀 Descripción

Proyecto desarrollado con Node.js, Express, Handlebars y Socket.io, correspondiente a la Segunda Entrega del Proyecto Backend.
Incluye:

API REST de productos y carritos

Motor de plantillas Handlebars

Actualización en tiempo real con WebSockets

Persistencia en archivos JSON

Vistas dinámicas: Home y Productos en Tiempo Real

📦 Tecnologías

Node.js

Express

Handlebars

Socket.io

File System (fs/promises)

ECMAScript Modules

▶️ Ejecución del proyecto
npm install
npm start


Servidor disponible en:

http://localhost:8080

📁 Estructura del proyecto
/src
  /data
  /managers
  /routes
  /public
  /views
server.js

🛍️ Rutas de Productos — /api/products

GET / → Listar productos

GET /:pid → Obtener producto por ID

POST / → Crear producto

PUT /:pid → Actualizar producto

DELETE /:pid → Eliminar producto

🛒 Rutas de Carritos — /api/carts

POST / → Crear carrito

GET /:cid → Obtener productos del carrito

POST /:cid/product/:pid → Agregar producto al carrito

🖼 Vistas con Handlebars

Home (/)
Lista estática de productos.

RealTime Products (/realtimeproducts)

Lista actualizada automáticamente

Formulario para agregar

Botones para eliminar

Cambios en tiempo real mediante WebSockets

🔄 Actualización en tiempo real

Cada vez que se crea o elimina un producto:

El servidor emite io.emit("update-products")

La vista /realtimeproducts se actualiza automáticamente

Incluye animaciones suaves (fade-in / fade-out)

💾 Persistencia

Los datos se guardan en:

src/data/products.json
src/data/carts.json


Gestionados por:

ProductManager

CartManager