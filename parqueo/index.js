document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const usuario = document.getElementById('usuario').value;
    const contrasena = document.getElementById('contrasena').value;

    // Lógica de autenticación (ejemplo simplificado)
    if (usuario === 'admin' && contrasena === '1234') {
        alert('Inicio de sesión exitoso');
        window.location.href = 'parqueo.html';
    } else {
        alert('Usuario o contraseña incorrectos');
    }
});
