# 📝 Primera Entrega del Proyecto BackEnd  
## 📦 API de Productos y Carritos — Primera Entrega

Este proyecto implementa una **API REST** desarrollada con **Node.js** y **Express**, cumpliendo con los requisitos de la Primera Entrega del curso Backend.  
La API permite **administrar productos y carritos de compra**, utilizando **persistencia en archivos JSON** mediante un `ProductManager` y un `CartManager`.

---

## 🚀 Tecnologías utilizadas
- Node.js  
- Express  
- File System (`fs/promises`)  
- ECMAScript Modules (`"type": "module"`)

---

## ▶️ Cómo ejecutar el proyecto

### 1️⃣ Clonar el repositorio
```bash
git clone <URL_DEL_REPO>
cd api
2️⃣ Instalar dependencias
bash
Copiar código
npm install
3️⃣ Ejecutar el servidor
bash
Copiar código
npm start
El servidor correrá en:

arduino
Copiar código
http://localhost:8080
📁 Estructura del proyecto
bash
Copiar código
/src
  /data
    products.json
    carts.json
  /managers
    ProductManager.js
    CartManager.js
  /routes
    products.router.js
    carts.router.js
server.js
package.json
README.md
🛒 Rutas de Productos — /api/products
🟢 GET /api/products/
Obtiene todos los productos.

🟢 GET /api/products/:pid
Obtiene un producto específico por su ID.
Ejemplo:

bash
Copiar código
GET /api/products/2
🟢 POST /api/products/
Crea un nuevo producto (el id se autogenera).

Campos requeridos:

json
Copiar código
{
  "title": "Zapatillas Nike",
  "description": "Modelo Air Max",
  "code": "NK123",
  "price": 50000,
  "status": true,
  "stock": 10,
  "category": "calzado",
  "thumbnails": ["img1.jpg"]
}
🟢 PUT /api/products/:pid
Actualiza los campos de un producto (excepto el id).

🟢 DELETE /api/products/:pid
Elimina un producto por ID.

🛍️ Rutas de Carritos — /api/carts
🟢 POST /api/carts/
Crea un carrito vacío.
Devuelve:

json
Copiar código
{
  "id": 1,
  "products": []
}
🟢 GET /api/carts/:cid
Obtiene los productos de un carrito específico.

🟢 POST /api/carts/:cid/product/:pid
Agrega un producto al carrito.

Comportamiento:

Si el producto no existe → se agrega con quantity: 1.

Si ya existe → se incrementa su quantity.

Ejemplo:

bash
Copiar código
POST /api/carts/1/product/2
💾 Persistencia
La información se almacena en:

bash
Copiar código
src/data/products.json
src/data/carts.json
La API utiliza:

ProductManager para gestionar productos

CartManager para gestionar carritos

Ambos realizan lectura/escritura asíncrona con fs/promises