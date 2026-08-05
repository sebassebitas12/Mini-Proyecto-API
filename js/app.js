// Mock inicial de productos (simula la base de datos)
let productos = [
  { id: 1, nombre: "Teclado mecánico", precio: 45000, cantidad: 10 },
  { id: 2, nombre: "Mouse inalámbrico", precio: 18000, cantidad: 25 },
  { id: 3, nombre: "Monitor 24 pulgadas", precio: 120000, cantidad: 5 }
];

// Selección de elementos del DOM
const listaProductosEl = document.getElementById("lista-productos");

// Selección de elementos del formulario
const formProductoEl = document.getElementById("form-producto");
const inputNombreEl = document.getElementById("input-nombre");
const inputPrecioEl = document.getElementById("input-precio");
const inputCantidadEl = document.getElementById("input-cantidad");
const contadorProductosEl = document.getElementById("contador-productos");

// Guarda el ID del producto que se está editando (null si es registro nuevo)
let idEnEdicion = null;

// Renderiza la lista de productos en pantalla
function renderizarProductos() {
  contadorProductosEl.textContent = `Total de productos: ${productos.length}`;
  listaProductosEl.innerHTML = "";

  if (productos.length === 0) {
    listaProductosEl.innerHTML = "<li>No hay productos registrados.</li>";
    return;
  }

  productos.forEach(producto => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${producto.nombre} - ₡${producto.precio} (Cantidad: ${producto.cantidad})
      <button class="btn-editar" data-id="${producto.id}">Editar</button>
      <button class="btn-eliminar" data-id="${producto.id}">Eliminar</button>
    `;
    listaProductosEl.appendChild(li);
  });
}

renderizarProductos();

// Agrega un nuevo producto al arreglo
function agregarProducto(nombre, precio, cantidad) {
  const nuevoProducto = {
    id: Date.now(),
    nombre,
    precio,
    cantidad
  };

  productos.push(nuevoProducto);
  renderizarProductos();
}

// Elimina un producto del arreglo por su ID
function eliminarProducto(id) {
  productos = productos.filter(producto => producto.id !== id);
  renderizarProductos();
}

// Actualiza los datos de un producto existente
function actualizarProducto(id, nombre, precio, cantidad) {
  const producto = productos.find(producto => producto.id === id);

  if (producto) {
    producto.nombre = nombre;
    producto.precio = precio;
    producto.cantidad = cantidad;
  }

  renderizarProductos();
}

// Captura el envío del formulario para registrar o actualizar un producto
formProductoEl.addEventListener("submit", function (evento) {
  evento.preventDefault();

  const nombre = inputNombreEl.value.trim();
  const precio = Number(inputPrecioEl.value);
  const cantidad = Number(inputCantidadEl.value);

  if (nombre === "" || precio <= 0 || cantidad <= 0) {
    alert("Por favor completa todos los campos con valores válidos.");
    return;
  }

  if (idEnEdicion !== null) {
    actualizarProducto(idEnEdicion, nombre, precio, cantidad);
    idEnEdicion = null;
  } else {
    agregarProducto(nombre, precio, cantidad);
  }

  formProductoEl.reset();
});

// Delegación de eventos para los botones de eliminar
listaProductosEl.addEventListener("click", function (evento) {
  if (evento.target.classList.contains("btn-eliminar")) {
    const id = Number(evento.target.dataset.id);
    const confirmar = confirm("¿Seguro que deseas eliminar este producto?");

    if (confirmar) {
      eliminarProducto(id);
    }
  }
});

// Delegación de eventos para los botones de editar
listaProductosEl.addEventListener("click", function (evento) {
  if (evento.target.classList.contains("btn-editar")) {
    const id = Number(evento.target.dataset.id);
    const producto = productos.find(producto => producto.id === id);

    inputNombreEl.value = producto.nombre;
    inputPrecioEl.value = producto.precio;
    inputCantidadEl.value = producto.cantidad;

    idEnEdicion = id;
  }
});