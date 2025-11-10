import { Router } from "express";
import CartManager from "../managers/CartManager.js";

const router = Router();
const cartManager = new CartManager("./src/data/carts.json");

/* Crear nuevo carrito */
router.post("/", async (req, res) => {
  const newCart = await cartManager.createCart();
  res.status(201).json(newCart);
});

/* Obtener productos de un carrito */
router.get("/:cid", async (req, res) => {
  const cart = await cartManager.getCartById(req.params.cid);
  cart
    ? res.json(cart.products)
    : res.status(404).json({ message: "Carrito no encontrado" });
});

/* Agregar producto a u carrito */
router.post("/:cid/product/:pid", async (req, res) => {
  const { cid, pid } = req.params;
  const updatedCart = await cartManager.addProductToCart(cid, pid);

  updatedCart
    ? res.json(updatedCart)
    : res.status(404).json({ message: "Error al agregar producto" });
});

export default router;