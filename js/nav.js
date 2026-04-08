document.addEventListener('DOMContentLoaded', () => { 
    const userRole = localStorage.getItem('userRole');
    const carritoLinkItem = document.getElementById('nav-link-carrito'); 

 
    if (userRole === 'admin' && carritoLinkItem) {
        carritoLinkItem.style.display = 'none'; 
        
        //Si el admin intenta acceder a carrito.html directamente, no lo dejara y redirige a la pagina principal
        if (window.location.pathname.includes('carrito.html')) {
            window.location.href = 'principal.html';
        }
    } 
    
    //Cerrar Sesión 
    const logoutBtn = document.getElementById("logout-btn");
    if (logoutBtn) {
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("userRole");
            localStorage.removeItem("carrito"); 
            window.location.href = "index.html"; 
        });
    }
});