import fs from "fs/promises";

// Clase para gestionar carritos almacenados en un archivo JSON
export default class CartManager {
  constructor(path) {
    this.path = path; //ruta del archivo
  }

  /* Obtiene todos los carritos */
  async getCarts() {
    const data = await fs.readFile(this.path, "utf-8").catch(() => "[]");
    return JSON.parse(data);
  }

  /* Guarda todos los carritos en el archivo */
  async saveCarts(carts) {
    await fs.writeFile(this.path, JSON.stringify(carts, null, 2));
  }

  /* Crear un nuevo carrito */
  async createCart() {
    const carts = await this.getCarts();
    const id = carts.length ? carts[carts.length - 1].id + 1 : 1;
    const newCart = { id, products: [] };
    carts.push(newCart);
    await this.saveCarts(carts);
    return newCart;
  }

  /* Obtiene un carrito por id */
  async getCartById(id) {
    const carts = await this.getCarts();
    return carts.find((c) => c.id == id);
  }

  /* Agrega un producto a un carrito */
  async addProductToCart(cartId, productId) {
    const carts = await this.getCarts();
    const cartIndex = carts.findIndex((c) => c.id == cartId);
    if (cartIndex === -1) return null;

    const cart = carts[cartIndex];
    const existingProduct = cart.products.find((p) => p.product == productId);

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.products.push({ product: productId, quantity: 1 });
    }

    carts[cartIndex] = cart;
    await this.saveCarts(carts);
    return cart;
  }
}