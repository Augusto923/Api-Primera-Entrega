const socket = io();

const productList = document.getElementById("product-list");

document.getElementById("product-form").addEventListener("submit", async (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const price = document.getElementById("price").value;

  const product = { title, price: Number(price) };

  await fetch("/api/products", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product)
  });

  socket.emit("new-product", product);

  // limpiar formulario
  document.getElementById("title").value = "";
  document.getElementById("price").value = "";
});

// Eliminar producto
async function deleteProduct(id) {
  await fetch(`/api/products/${id}`, { method: "DELETE" });
  socket.emit("delete-product", id);
}

// Recargar lista automáticamente con estilo Bootstrap
socket.on("update-products", async () => {
  const res = await fetch("/api/products");
  const products = await res.json();

  productList.innerHTML = "";

  products.forEach(p => {
    productList.innerHTML += `
      <li 
        class="list-group-item d-flex justify-content-between align-items-center"
        data-id="${p.id}"
      >
        <div>
          <strong>${p.title}</strong>
          <span class="text-muted"> — $${p.price}</span>
        </div>

        <button 
          onclick="deleteProduct(${p.id})"
          class="btn btn-sm btn-danger"
        >
          Eliminar
        </button>
      </li>
    `;
  });
});
