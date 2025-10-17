 function cerrarSesion() {
    localStorage.setItem("sesionActiva", "false"); // cerrar sesión, pero sin borrar usuario
    window.location.href = "./inicioSesion.html";  // volver al login
  }