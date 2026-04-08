document.addEventListener('DOMContentLoaded', () => {
    const userRole = localStorage.getItem('userRole');
    const logoutBtn = document.getElementById("logout-btn");
    const productsContainer = document.querySelector('.productos-container');
    const btnAgregarProducto = document.getElementById("agregarProducto"); 

    if (!userRole) {
        window.location.href = "index.html"; 
        return;
    }

    // inicializar productos mediante arreglo
    const productosIniciales = [
        { id: 1, nombre: "AURICULARES", precio: 1500, img: "../img/auriculares.jpeg", descripcion: "Ideal para sonidear en Cs 1.6." },
        { id: 2, nombre: "TECLADO", precio: 2300, img: "../img/teclado.jpeg", descripcion: "Teclado mecánico con iluminacion led." },
        { id: 3, nombre: "MOUSE", precio: 1900, img: "../img/mouse_i.jpeg", descripcion: "Mouse inalámbrico con iluminacion led." },
        { id: 4, nombre: "SILLA", precio: 2600, img: "../img/silla.jpg", descripcion: "Silla gamer última generación." }
    ];

    let productosActuales = JSON.parse(localStorage.getItem("productos"));
    
    if (!productosActuales || productosActuales.length === 0) {
        localStorage.setItem("productos", JSON.stringify(productosIniciales));
        productosActuales = productosIniciales; 
    }

    sincronizarProductosDOM(productosActuales);
    document.querySelectorAll('.producto-box').forEach(box => {
        const crudContainer = box.querySelector('.crud-buttons');
        const buyElements = box.querySelectorAll('.cantidad, .btn-agregar');
        
        // Muestra u oculta el botón de agregar producto (del html)
        if (btnAgregarProducto) {
             btnAgregarProducto.style.display = userRole === "admin" ? 'block' : 'none';
        }

        if (userRole === "admin") {
            // ADMIN
            buyElements.forEach(el => el.style.display = 'none');
            if (crudContainer) crudContainer.style.display = 'block'; 
            
        } else {
            // USER
            buyElements.forEach(el => el.style.display = 'block');
            if (crudContainer) crudContainer.style.display = 'none'; 
        }
    });


    productsContainer.addEventListener('click', (e) => {
        const target = e.target;
        const box = target.closest('.producto-box');
        const id = box ? parseInt(box.id.replace('producto-', '')) : null;

        if (!id) return;

        if (target.classList.contains('btn-agregar')) {
            const nombre = target.dataset.nombre;
            const precio = parseFloat(target.dataset.precio);
            const imgElement = box.querySelector('.producto-img');
            const img = imgElement ? imgElement.src : '';
            const cantidadInput = box.querySelector('.cantidad');
            const cantidad = parseInt(cantidadInput.value);
            agregarAlCarrito(id, nombre, precio, img, cantidad);

        } else if (target.classList.contains('edit-btn')) {
            editarProducto(id);
        
        } else if (target.classList.contains('delete-btn')) {
            eliminarProducto(id);
        }
    });

    if (btnAgregarProducto) {
        btnAgregarProducto.addEventListener('click', agregarProducto);
    }

    //Cierre de Sesión
    logoutBtn.addEventListener("click", () => {
        localStorage.removeItem("userRole");
        window.location.href = "index.html";
    });
});

// ------------------------------------------------------------------
function sincronizarProductosDOM(productos) {

    
    for (let i = 1; i <= 4; i++) { 
        const box = document.getElementById(`producto-${i}`); 
        const producto = productos.find(p => p.id === i); // Busca el producto por ID

        if (box && producto) {
            box.style.display = 'block'; 
            box.querySelector('.producto-img').src = producto.img;
            box.querySelector('.producto-img').alt = producto.nombre;
            box.querySelector('.nombre').textContent = producto.nombre;
            box.querySelector('.descripcion').textContent = producto.descripcion;
            box.querySelector('.precio').textContent = `$${producto.precio.toFixed(2)}`;
            
            const btnAgregar = box.querySelector('.btn-agregar');
            
            if(btnAgregar) {
                btnAgregar.dataset.id = producto.id;
                btnAgregar.dataset.nombre = producto.nombre;
                btnAgregar.dataset.precio = producto.precio;
            }

        } else if (box) {
           
            box.style.display = 'none'; 
        }
    }
}



// CRUD, CARRITO Y AGREGAR

function agregarProducto() {
    let productos = JSON.parse(localStorage.getItem("productos")) || [];
    
    const idsExistentes = productos.map(p => p.id);
    const idLibre = [1, 2, 3, 4].find(id => !idsExistentes.includes(id));
    
    if (!idLibre) {
        alert("No hay espacios libres en el catálogo para agregar un nuevo producto. Por favor, elimine uno.");
        return;
    }
    
    let nombre = prompt("Nombre del nuevo producto:", "Nuevo Producto");
    if (!nombre) return; 

    let precio = prompt("Precio del nuevo producto:", 1000);
    const precioFloat = parseFloat(precio);
    if (isNaN(precioFloat) || precioFloat <= 0) {
        alert("Precio no válido. Operación cancelada.");
        return;
    }

    let descripcion = prompt("Descripción del nuevo producto:", "Producto agregado por el administrador.");
    if (!descripcion) descripcion = "Sin descripción";

    let img = prompt("URL de la imagen (ej: ../img/nueva.jpg):", "../img/auriculares.jpeg");
    if (!img) img = "../img/placeholder.jpg"; 

    const nuevoProducto = {
        id: idLibre,
        nombre: nombre.toUpperCase(),
        precio: precioFloat,
        descripcion: descripcion,
        img: img
    };

    productos.push(nuevoProducto);
    
    localStorage.setItem("productos", JSON.stringify(productos));
    sincronizarProductosDOM(productos); 
    alert(`¡Producto "${nombre}" agregado a la caja ${idLibre} con éxito!`);
}


// EDITAR ADMIN
function editarProducto(id) {
    let productos = JSON.parse(localStorage.getItem("productos"));
    const index = productos.findIndex(p => p.id === id); 
    
    if (index !== -1) {
        let productoAEditar = productos[index];
        
        let nuevoNombre = prompt("Nuevo nombre:", productoAEditar.nombre);
        let nuevoPrecio = prompt("Nuevo precio:", productoAEditar.precio);
        let nuevaDescripcion = prompt("Nueva descripción:", productoAEditar.descripcion);

        if (nuevoNombre === null || nuevoPrecio === null || nuevaDescripcion === null) {
            alert("Edición cancelada.");
            return;
        }
        
        const precioFloat = parseFloat(nuevoPrecio);
        if (isNaN(precioFloat) || precioFloat <= 0) {
            alert("Precio no válido. La edición ha sido cancelada.");
            return;
        }
        
        productos[index].nombre = nuevoNombre.toUpperCase();
        productos[index].precio = precioFloat;
        productos[index].descripcion = nuevaDescripcion; 
        localStorage.setItem("productos", JSON.stringify(productos));
        
     sincronizarProductosDOM(productos);
        
        alert(`Producto ID ${id} editado correctamente.`);
    } else {
        alert(`Error: Producto con ID ${id} no encontrado.`); 
    }
}

// ADMIN ELIMINAR
function eliminarProducto(id) {
    if (confirm(`¿Estás seguro de eliminar el producto ID ${id}?`)) {
        let productos = JSON.parse(localStorage.getItem("productos"));
        
        productos = productos.filter(p => p.id !== id);
        
        localStorage.setItem("productos", JSON.stringify(productos));
        
        sincronizarProductosDOM(productos); 
        
        alert(`Producto ID ${id} eliminado con éxito.`);
    }
}


// USUARIO AGREGA PRODUCTO AL CARRITO
function agregarAlCarrito(id, nombre, precio, img, cantidad) {
    let carrito = JSON.parse(localStorage.getItem("carrito")) || [];
    const itemExistente = carrito.find(item => item.id === id);

    if (itemExistente) {
        itemExistente.cantidad += cantidad;
    } else {
        carrito.push({ id, nombre, precio, cantidad, img }); 
    }

    localStorage.setItem("carrito", JSON.stringify(carrito));
    alert(`${nombre} Agregado al carrito (x ${cantidad} unidades) `);
}