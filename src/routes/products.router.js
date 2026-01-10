import { Router } from "express";
import ProductDAO from "../dao/ProductDAO.js";

const router = Router();
const productDAO = new ProductDAO();

// GET /api/products Paginación + filtros + ordenamiento
router.get("/", async (req, res) => {
  try {
    const {
      limit = 10,
      page = 1,
      sort,
      query
    } = req.query;

    let filter = {};

    // Filtro por categoría o disponibilidad
    if (query) {
      if (query === "true" || query === "false") {
        filter.status = query === "true";
      } else {
        filter.category = query;
      }
    }

    let options = {
      limit: Number(limit),
      page: Number(page),
      lean: true
    };

    // Ordenamiento por precio
    if (sort) {
      options.sort = { price: sort === "asc" ? 1 : -1 };
    }

    const result = await productDAO.getProducts(filter, options);

    res.json({
      status: "success",
      payload: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: result.hasPrevPage
        ? `/api/products?page=${result.prevPage}`
        : null,
      nextLink: result.hasNextPage
        ? `/api/products?page=${result.nextPage}`
        : null
    });

  } catch (error) {
    res.status(500).json({
      status: "error",
      error: error.message
    });
  }
});

// GET /api/products/:pid
router.get("/:pid", async (req, res) => {
  try {
    const product = await productDAO.getById(req.params.pid);
    product
      ? res.json(product)
      : res.status(404).json({ message: "Producto no encontrado" });
  } catch {
    res.status(400).json({ message: "ID inválido" });
  }
});

// POST /api/products
router.post("/", async (req, res) => {
  try {
    const product = await productDAO.create(req.body);

    // WebSocket
    req.io.emit("update-products");

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/products/:pid
router.put("/:pid", async (req, res) => {
  try {
    const updated = await productDAO.update(req.params.pid, req.body);
    updated
      ? res.json(updated)
      : res.status(404).json({ message: "Producto no encontrado" });
  } catch {
    res.status(400).json({ message: "ID inválido" });
  }
});

// DELETE /api/products/:pid
router.delete("/:pid", async (req, res) => {
  try {
    const deleted = await productDAO.delete(req.params.pid);

    if (!deleted)
      return res.status(404).json({ message: "Producto no encontrado" });

    // WebSocket
    req.io.emit("update-products");

    res.json({ message: "Producto eliminado" });
  } catch {
    res.status(400).json({ message: "ID inválido" });
  }
});

export default router;
