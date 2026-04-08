class Usuario {

    constructor(email, password, nombre, rol = 'user') {
        this.email = email;
        this.password = password;
        this.nombre = nombre;
        this.rol = rol;
    }

    static inicializarUsuarios() {
        const usuariosIniciales = [
            new Usuario('admin@utn.com', '1234', 'Emmanuel Gonzalez', 'admin'),
            new Usuario('user@utn.com', '123456', 'Jorge Lamberti', 'user')
        ];
        localStorage.setItem('usuariosRegistrados', JSON.stringify(usuariosIniciales));
    }

    // Verificar login
    static verificarLogin(email, password) {
        const usuarios = JSON.parse(localStorage.getItem('usuariosRegistrados')) || [];
        const usuario = usuarios.find(u => u.email === email && u.password === password);

        if (usuario) {
            localStorage.setItem("userRole", usuario.rol);
            localStorage.setItem("userName", usuario.nombre); 
            return true;
        }
        return false;
    }
}

// -------------------- LÓGICA LOGIN --------------------
document.addEventListener('DOMContentLoaded', () => {

    if (!localStorage.getItem('usuariosRegistrados')) {
        Usuario.inicializarUsuarios();
    }

    const loginForm = document.getElementById('login-form');

    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value.trim();

        if (Usuario.verificarLogin(email, password)) {
            alert("Usuario encontrado, iniciar sesión");
            document.open();
            document.write('<script>window.location.href="principal.html";<\/script>');
            document.close();
        } else {
            alert("Email o contraseña incorrectos.");
        }
    });
});