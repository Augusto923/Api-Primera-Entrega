//npm install express
//npm init -y
//node server.js

import mongoose from "mongoose";
import express from "express";
import productsRouter from "./src/routes/products.router.js";
import cartsRouter from "./src/routes/carts.router.js";
import viewsRouter from "./src/routes/views.router.js";

import { Server } from "socket.io";
import handlebars from "express-handlebars";

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 8080;

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Handlebars
app.engine("handlebars", handlebars.engine());
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "/src/views"));

// Archivos estáticos
app.use(express.static(path.join(__dirname, "/src/public")));

// Rutas vistas
app.use("/", viewsRouter);

mongoose.connect("mongodb://127.0.0.1:27017/ecommerce")
  .then(() => console.log("🤗 MongoDB conectado"))
  .catch(err => console.error("☠️ Error Mongo:", err));

// Servidor HTTP
const httpServer = app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});

// Servidor WebSocket
export const io = new Server(httpServer);

// Rutas API (inyectando io)
app.use("/api/products", (req, res, next) => {
  req.io = io;
  next();
}, productsRouter);

app.use("/api/carts", cartsRouter);

// Eventos socket
io.on("connection", socket => {
  console.log("Cliente conectado via WebSocket");
});