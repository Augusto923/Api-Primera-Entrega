import { Router } from "express";
import { CartModel } from "../models/Cart.js";

const router = Router();

// Crear nuevo carrito
router.post("/", async (req, res) => {
  try {
    const newCart = await CartModel.create({ products: [] });
    res.status(201).json(newCart);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Obtener productos de un carrit(con populate)
router.get("/:cid", async (req, res) => {
  try {
    const cart = await CartModel
      .findById(req.params.cid)
      .populate("products.product");

    cart
      ? res.json(cart.products)
      : res.status(404).json({ message: "Carrito no encontrado" });
  } catch {
    res.status(400).json({ message: "ID de carrito inválido" });
  }
});

// Agregar producto a un carrito
router.post("/:cid/product/:pid", async (req, res) => {
  try {
    const { cid, pid } = req.params;

    const cart = await CartModel.findById(cid);
    if (!cart)
      return res.status(404).json({ message: "Carrito no encontrado" });

    const existingProduct = cart.products.find(
      p => p.product.toString() === pid
    );

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.products.push({ product: pid, quantity: 1 });
    }

    await cart.save();
    res.json(cart);

  } catch {
    res.status(400).json({ message: "Error al agregar producto" });
  }
});

// ELIMINAR un producto del carrito
router.delete("/:cid/products/:pid", async (req, res) => {
  try {
    const { cid, pid } = req.params;

    const cart = await CartModel.findById(cid);
    if (!cart)
      return res.status(404).json({ message: "Carrito no encontrado" });

    cart.products = cart.products.filter(
      p => p.product.toString() !== pid
    );

    await cart.save();
    res.json(cart);

  } catch {
    res.status(400).json({ message: "Error al eliminar producto" });
  }
});

// Actualizar TODOS los productos del carrito
router.put("/:cid", async (req, res) => {
  try {
    const { cid } = req.params;
    const { products } = req.body;

    const cart = await CartModel.findByIdAndUpdate(
      cid,
      { products },
      { new: true }
    );

    cart
      ? res.json(cart)
      : res.status(404).json({ message: "Carrito no encontrado" });

  } catch {
    res.status(400).json({ message: "Error al actualizar carrito" });
  }
});

// Actualizar SOLO la cantidad de un producto
router.put("/:cid/products/:pid", async (req, res) => {
  try {
    const { cid, pid } = req.params;
    const { quantity } = req.body;

    const cart = await CartModel.findById(cid);
    if (!cart)
      return res.status(404).json({ message: "Carrito no encontrado" });

    const product = cart.products.find(
      p => p.product.toString() === pid
    );

    if (!product)
      return res.status(404).json({ message: "Producto no encontrado en carrito" });

    product.quantity = quantity;
    await cart.save();

    res.json(cart);

  } catch {
    res.status(400).json({ message: "Error al actualizar cantidad" });
  }
});

// Eliminar TODOS los productos del carrito
router.delete("/:cid", async (req, res) => {
  try {
    const cart = await CartModel.findByIdAndUpdate(
      req.params.cid,
      { products: [] },
      { new: true }
    );

    cart
      ? res.json(cart)
      : res.status(404).json({ message: "Carrito no encontrado" });

  } catch {
    res.status(400).json({ message: "Error al vaciar carrito" });
  }
});

export default router;
