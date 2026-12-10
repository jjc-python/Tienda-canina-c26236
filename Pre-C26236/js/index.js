//FUNCIONES para enviar objetos al array
import{ agregarAlCarrito } from "./funcionesCarrito.js";
import { obtenerCarrito } from "./storage.js";
import { actualizarContador } from "./ui.js";   

// Funcioes que creamos que se ocupe de renderizar las tarjetas de 
const renderizarProductos = () => {
    // Agarramos el div para meter las tarjetas
    const contenedor = document.getElementById("contenedor-tarjetas");
    fetch("./data/productos.json")
      .then((response) => response.json())
      .then((data) => {
        data.forEach((producto) => {
          const tarjeta = document.createElement("article");
          tarjeta.classList.add("card", "text-dark");
          console.log(producto);

          // Importante: la url de la imagen...👾

          const img = document.createElement("img");
          
          img.src = `./${producto.img}`;
          img.alt = producto.nombre;
           
          const titulo = document.createElement("h3");
          titulo.textContent = producto.nombre;

          const precio = document.createElement("p");
          precio.textContent = `$${producto.precio}`;

          const boton = document.createElement("button");
          boton.classList.add("btn", "bg-secondary", "text-dark");
          boton.textContent = "Agregar al carrito";

          boton.addEventListener("click", () => {
            agregarAlCarrito(producto);
          });

         // Sigo dentro del ciclo
         // Armar la esctructura de la tarjeta
          tarjeta.appendChild(img);
          tarjeta.appendChild(titulo);
          tarjeta.appendChild(boton);
          tarjeta.appendChild(precio);

        
          contenedor.appendChild(tarjeta);
          console.log("Tarjeta agregada")
        });
      })
      .catch((error) => console.log(error));
};

document.addEventListener("DOMContentLoaded", () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);
    renderizarProductos();
})