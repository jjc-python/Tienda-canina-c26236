import { 
    guardarCarrito,
    obtenerCarrito,
    vaciaCarritoStorage,
 } from "./storage.js";

 import {actualizarContador, mostrarMensaje} from "./ui.js";

export const agregarAlCarrito = (producto) => {
   // Usamos la funcion que pide el carrito al localStorage
   const carrito = obtenerCarrito();
   carrito.push(producto);
   
   // Usamos la funcion que guarda en el carrito de localStorage
   guardarCarrito(carrito);

   //Usamos la funcion UI que actualiza en numero carrito
   actualizarContador(carrito);
   mostrarMensaje("Producto Agregado 🛒 ");
};

export const eliminarProducto = (indice) => {
   // Elimina un Elemento del array
   const carrito = obtenerCarrito();
   carrito.splice(indice, 1);

   //Actualiza el carrito en el localStorage
   guardarCarrito(carrito);

   // actualizamos el contador
   actualizarContador(carrito);
   mostrarMensaje("Producto eliminado ❌")
};

export const vaciarCarrito = () => {
    vaciaCarritoStorage();
    actualizarContador([]);
    mostrarMensaje("Carrito vacio. 🤷");
   
    const confirmacion = confirm("¿Queres vaciar el carrito?");
    if (confirmacion){
        vaciaCarritoStorage();
        actualizarContador([]);
        mostrarMensaje("carrito vaciado");
        return;
    }

};