import { Router } from "express";
import ProductManager from "../managers/ProductManager.js";

const router = Router();
const productManager = new ProductManager("./src/data/products.json");

/*GET - todos los productos */
router.get("/", async (req, res) => {
  const products = await productManager.getProducts();
  res.json(products);
});

/* GET - producto por id */
router.get("/:pid", async (req, res) => {
  const product = await productManager.getProductById(req.params.pid);
  product
    ? res.json(product)
    : res.status(404).json({ message: "Producto no encontrado" });
});

/* POST - nuevo producto */
router.post("/", async (req, res) => {
  const productData = req.body;
  const product = await productManager.addProduct(productData);

  // Notificar a todos los clientes WebSocket
  req.io.emit("update-products");

  res.status(201).json(product);
});

/* PUT - actualizar producto */
router.put("/:pid", async (req, res) => {
  const updated = await productManager.updateProduct(req.params.pid, req.body);
  updated
    ? res.json(updated)
    : res.status(404).json({ message: "Producto no encontrado" });
});

/* DELETE - eliminar producto */
router.delete("/:pid", async (req, res) => {
  const deleted = await productManager.deleteProduct(req.params.pid);

  if (!deleted)
    return res.status(404).json({ message: "Producto no encontrado" });

  // Notificar por WebSocket
  req.io.emit("update-products");

  res.json({ message: "Producto eliminado" });
});

export default router;