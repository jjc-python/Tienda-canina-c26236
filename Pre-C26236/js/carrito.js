import { obtenerCarrito } from "./storage.js";
import { eliminarProducto, vaciarCarrito } from "./funcionesCarrito.js";
import { actualizarContador } from "./ui.js";

const renderizarCarrito = () => {
    const carrito = obtenerCarrito();
    actualizarContador(carrito);

      const contenedor = document.getElementById("contenedor-carrito");
      const divAcciones = document.getElementById("acciones-carrito");
      
      contenedor.innerHTML = "";
      divAcciones.innerHTML = "";

      // Si no hay productos en el carrito

      if (!carrito.length) {
        const mensaje = document.createElement("p");
        mensaje.classList.add("mensaje-carrito-vacio");
        mensaje.textContent = "Tu carrito esta vacio";
        
        contenedor.appendChild(mensaje);

        // Importante: sin el return, la funcion no corta e intyenta renderizar tarjetas
        // El return corta por completo la funcion de  "renderizacion" 
        return;

      };

      // sSi hay productos en elk carrito 
      carrito.forEach((producto,index) => {
        const tarjeta = document.createElement("article");
        tarjeta.classList.add("card");

        //Importante: la URL de la img

        const img = document.createElement("img");
        img.src = `../${producto.img}`;
        img.alt = producto.nombre;

        const titulo = document.createElement("h3");
        titulo.textContent = producto.nombre;

        const precio = document.createElement("p");
        precio.textContent = `$${producto.precio}`;

        const btnEliminar = document.createElement("button");
        btnEliminar.classList.add("btn");
        btnEliminar.classList.add("btn-eliminar-carrito");
        btnEliminar.textContent = "Eliminar producto";

        btnEliminar.addEventListener("click", () => {
            // Se borra como dato e del storage, pero no deL DOM
            eliminarProducto(index);

            //Reseteamos el DOM
            renderizarCarrito();
        });

        tarjeta.appendChild(img);
        tarjeta.appendChild(titulo);
        tarjeta.appendChild(precio);
        tarjeta.appendChild(btnEliminar);

        contenedor.appendChild(tarjeta);

      });
    
      const btnVaciar = document.createElement("button");
      btnVaciar.classList.add("btn");
      btnVaciar.classList.add("btn-vaciar-carrito");
      btnVaciar.textContent = "Vaciar carrito";

      btnVaciar.addEventListener("click",() => {
        vaciarCarrito();
        renderizarCarrito();
      });

      divAcciones.appendChild(btnVaciar);

};

document.addEventListener("DOMContentLoaded", () => {
   renderizarCarrito();
});