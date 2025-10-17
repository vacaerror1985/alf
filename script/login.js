
function Enviar(event) {
    event.preventDefault(); // Evita recargar el formulario

    // Datos ingresados por el usuario
    const correoIngresado = document.getElementById("email").value;
    const contraIngresada = document.getElementById("password").value;

    // Datos guardados en localStorage
    const correoGuardado = localStorage.getItem("email");
    const contraGuardada = localStorage.getItem("password");

    // Validación: ¿existe usuario registrado?
    if (!correoGuardado || !contraGuardada) {
        alert("No hay usuarios registrados. Por favor regístrate primero.");
        return;
    }

    // Comparación
    if (correoIngresado === correoGuardado && contraIngresada === contraGuardada) {
        alert("Inicio de sesión exitoso");
        window.location.href = "../index2.html"; // Redirigir
    } else {
        alert("Correo o contraseña incorrectos");
    }
}
