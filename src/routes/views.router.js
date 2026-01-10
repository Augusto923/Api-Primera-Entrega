import { Router } from "express";
import ProductDAO from "../dao/ProductDAO.js";
import { CartModel } from "../models/Cart.js";

const router = Router();
const productDAO = new ProductDAO();

// Vista productos paginacipn
router.get("/products", async (req, res) => {
  try {
    const { page = 1 } = req.query;

    const result = await productDAO.getProducts(
      {},
      { page, limit: 6, lean: true }
    );

    res.render("products", {
      title: "Productos",
      products: result.docs,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevPage: result.prevPage,
      nextPage: result.nextPage
    });

  } catch (error) {
    res.status(500).send("Error al cargar productos");
  }
});

//Vista detalle del producto
router.get("/products/:pid", async (req, res) => {
  try {
    const product = await productDAO.getById(req.params.pid);

    if (!product) {
      return res.status(404).send("Producto no encontrado");
    }

    res.render("productDetail", {
      title: product.title,
      product
    });

  } catch {
    res.status(400).send("ID inválido");
  }
});

// Vista carrito
router.get("/carts/:cid", async (req, res) => {
  try {
    const cart = await CartModel
      .findById(req.params.cid)
      .populate("products.product")
      .lean();

    if (!cart) {
      return res.status(404).send("Carrito no encontrado");
    }

    res.render("cart", {
      title: "Mi carrito",
      products: cart.products
    });

  } catch {
    res.status(400).send("ID de carrito inválido");
  }
});

export default router;
