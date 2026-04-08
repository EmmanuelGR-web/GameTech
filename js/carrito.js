let carrito = JSON.parse(localStorage.getItem("carrito")) || [];


const PRODUCTOS_ESTATICOS = [
    { id: 1, nombre: "AURICULARES", precio: 1500, img: "../img/auriculares.jpeg", cantidad: 1 },
    { id: 2, nombre: "TECLADO", precio: 2300, img: "../img/teclado.jpeg", cantidad: 1 },
    { id: 3, nombre: "MOUSE", precio: 1900, img: "../img/mouse_i.jpeg", cantidad: 1 },
    { id: 4, nombre: "SILLA", precio: 2600, img: "../img/silla.jpg", cantidad: 1 }
];


function mostrarCarrito() {
    
    // LIMPIEZA/RESETEO:
    for (let i = 1; i <= 4; i++) {
        const item = document.getElementById(`item-${i}`);
        if (item) {
            
            // Buscar el producto base en la lista estática
            const productoBase = PRODUCTOS_ESTATICOS.find(p => p.id === i);
            
            if (productoBase) {
                item.querySelector(".nombre").textContent = productoBase.nombre; 
                item.querySelector(".precio").textContent = `Precio: $${productoBase.precio.toFixed(2)}`;
            } else {
                item.querySelector(".nombre").textContent = `Producto ${i} Desconocido`;
                item.querySelector(".precio").textContent = "Precio: N/A";
            }
            
            item.querySelector("input").value = 0; 
        }
    }
    
    // Itera sobre los productos del carrito (solo los comprados)
    carrito.forEach((producto) => {
        const item = document.getElementById(`item-${producto.id}`);
        if (item) {
            item.querySelector("input").value = producto.cantidad; 
        }
    });
    
    actualizarTotal();
}


function actualizarCantidadCarrito(id, nuevaCantidad) {
    let cantidadInt = parseInt(nuevaCantidad);
    const index = carrito.findIndex(p => p.id === id);
    
    if (cantidadInt > 0) {
        if (index !== -1) {
            
            carrito[index].cantidad = cantidadInt;
        } else {
        
            const productoBase = PRODUCTOS_ESTATICOS.find(p => p.id === id);
            if (productoBase) {
                 carrito.push({
                    id: id,
                    nombre: productoBase.nombre,
                    precio: productoBase.precio,
                    cantidad: cantidadInt,
                    img: productoBase.img 
                });
            }
        }
    } else {
        if (index !== -1) {
            carrito.splice(index, 1);
        }
    }
    
    localStorage.setItem("carrito", JSON.stringify(carrito));
    mostrarCarrito(); 
}

function cambiarCantidad(id, cambio) {
    const inputId = `cantidad-input-${id}`;
    const inputElement = document.getElementById(inputId);
    
    if (inputElement) {
        let cantidadActual = parseInt(inputElement.value);
        let nuevaCantidad = cantidadActual + cambio;
        
        if (nuevaCantidad < 0) {
            nuevaCantidad = 0;
        }

        inputElement.value = nuevaCantidad; 
        
        actualizarCantidadCarrito(id, nuevaCantidad);
    }
}


function eliminarProductoCarrito(id) {
    if (confirm(`¿Estás seguro de eliminar completamente el producto ID ${id} del carrito?`)) {
        
        // 1. Filtra el carrito para eliminar el producto con ese ID
        carrito = carrito.filter(p => p.id !== id);
        localStorage.setItem("carrito", JSON.stringify(carrito));
        
        // 2. Vuelve a dibujar el carrito para que la caja se limpie/oculte
        mostrarCarrito(); 
    }
}


function actualizarTotal() {
    const total = carrito.reduce((sum, p) => sum + p.precio * p.cantidad, 0);
    document.getElementById("total-compras").textContent = `Total de Compras: $${total.toFixed(2)}`;
}



function finalizarCompra() {
    if (carrito.length === 0) {
        alert("Tu carrito está vacío.");
        return;
    }
    const modal = document.getElementById("modalCompra");
    const detalle = document.getElementById("detalle-compra");


    let resumenHTML = "<ul>";
    carrito.forEach(p => {
        resumenHTML += `<li>${p.nombre} — Cantidad: ${p.cantidad} — $${(p.precio * p.cantidad).toFixed(2)}</li>`;
    });
    resumenHTML += `</ul><p><strong>Total: $${carrito.reduce((sum, p) => sum + p.precio * p.cantidad, 0).toFixed(2)}</strong></p>`;

    detalle.innerHTML = resumenHTML;
    modal.style.display = "flex";

}


function vaciarCarritoTotal() {
  
    carrito = []; 
    localStorage.removeItem("carrito"); 
    document.getElementById('modalCompra').style.display = 'none';
    mostrarCarrito(); 
    
  
}



document.addEventListener('DOMContentLoaded', () => {
    
    mostrarCarrito(); 
    
    document.getElementById('btn-comprar').addEventListener('click', finalizarCompra);
    
    document.getElementById('cerrarModal').addEventListener('click', vaciarCarritoTotal);
  
    //CERRAR SESIÓN
    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("userRole");
            window.location.href = "index.html";
        });
    }
});