import fs from "fs/promises";

export default class ProductManager {
    constructor(path) {
        this.path = path;
    }

    async getProducts() {
        const data = await fs.readFile(this.path, "utf-8").catch(() => "[]");
        return JSON.parse(data);
    }


    /* Busca un producto específico por su id */
    async getProductById(id) {
        const products = await this.getProducts();

        return products.find((p) => p.id == id);
    }


    /* Agrega un nuevo producto al archivo */
    async addProduct(product) {

        const products = await this.getProducts();

        const id = products.length ? products[products.length - 1].id + 1 : 1;
        const newProduct = { id, status: true, ...product };
        products.push(newProduct);
        await fs.writeFile(this.path, JSON.stringify(products, null, 2));
        return newProduct;
    }


    /* Actualiza un producto existente */
    async updateProduct(id, updatedData) {
        const products = await this.getProducts();
        const index = products.findIndex((p) => p.id == id);
        if (index === -1) return null;
        products[index] = { ...products[index], ...updatedData, id: products[index].id };
        await fs.writeFile(this.path, JSON.stringify(products, null, 2));
        return products[index];
    }


    /* Elimina un producto por id */
    async deleteProduct(id) {
        const products = await this.getProducts();
        const filtered = products.filter((p) => p.id != id);
        if (products.length === filtered.length) return false;
        await fs.writeFile(this.path, JSON.stringify(filtered, null, 2));
        return true;
    }
}