document.addEventListener('DOMContentLoaded', () => {
    const userRole = localStorage.getItem('userRole');
    const userName = localStorage.getItem('userName'); 
    const welcomeBox = document.getElementById('welcome-message');
    const logoutBtn = document.getElementById('logout-btn');

    if (!userRole) {
        alert('Sesión no válida. Por favor, inicie sesión.');

        document.open();
        document.write('<script>window.location.href="index.html";<\/script>');
        document.close();
        return;
    }

    // Crear carrito si no existe
    if (!localStorage.getItem('carrito')) {
        localStorage.setItem('carrito', JSON.stringify([]));
    }

    if (welcomeBox && userName) {
        
        if (userRole === 'admin') {
            welcomeBox.innerHTML = `
                <h1>¡Bienvenido!</h1>
                <p>Como administrador del sistema podes gestionar los productos ingresando al link "PRODUCTOS".</p>`;
        } else {
            welcomeBox.innerHTML = `
                <h1>¡Bienvenido!</h1>
                <p>Desde la seccion PRODUCTOS puedes elegir el articulo que deseas comprar, una vez agregado al carrito de compras, deberas ir al link CARRITO para realizar la compra o modificarla.</p>`;
        }
    } else if (welcomeBox) {
        // Fallback si por alguna razón no se guardó el nombre (mantenemos el comportamiento original)
        if (userRole === 'admin') {
            welcomeBox.innerHTML = `
                <h1>¡Bienvenido! </h1>
                <p>Como administrador del sistema podes gestionar los productos ingresando al link "PRODUCTOS".</p>`;
        } else {
            welcomeBox.innerHTML = `
                <h1>¡Bienvenido!</h1>
                <p>Desde la seccion PRODUCTOS puedes elegir el articulo que deseas comprar, una vez agregado al carrito de compras, deberas ir al link CARRITO para realizar la compra o modificarla.</p>`;
        }
    }

    //Cerrar Sesión
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('userRole');
        localStorage.removeItem('userName'); 
        alert("Sesión cerrada.");
        document.open();
        document.write('<script>window.location.href="index.html";<\/script>');
        document.close();
    });
});



// BIENVENIDA DEL ROBOT
const mensajeRobotDiv = document.getElementById('robot-mensaje');

function darBienvenida() {
    if (!mensajeRobotDiv) {
        console.error("No se encontró el contenedor de mensaje del robot.");
        return;
    }

    const nombreCompleto = localStorage.getItem("userName"); 
    const nombreParaMostrar = nombreCompleto ? nombreCompleto : "Usuario";

    mensajeRobotDiv.textContent = `¡Hola ${nombreParaMostrar}! Bienvenido al sistema.`;
    mensajeRobotDiv.classList.add('mostrar');
   
    // OCULTAR MENSAJE
    setTimeout(() => {
        mensajeRobotDiv.classList.remove('mostrar');
    }, 6000);
}
setTimeout(darBienvenida, 850);