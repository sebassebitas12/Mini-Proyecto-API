// Mock inicial de productos (simula la base de datos)
let productos = [
  { id: 1, nombre: "Teclado mecánico", precio: 45000, cantidad: 10 },
  { id: 2, nombre: "Mouse inalámbrico", precio: 18000, cantidad: 25 },
  { id: 3, nombre: "Monitor 24 pulgadas", precio: 120000, cantidad: 5 }
];
// Selección de elementos del DOM
const listaProductosEl = document.getElementById("lista-productos");