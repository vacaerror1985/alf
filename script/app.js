document.addEventListener("DOMContentLoaded", () => {
  const inputFoto = document.getElementById("inputFoto"); // Solo existe en perfil.html
  const fotoPerfil = document.getElementById("fotoPerfil"); // Solo existe en perfil.html
  const fotoUsuario = document.getElementById("fotoUsuario"); // Siempre existe en todas las páginas

  // 🔹 Si el input existe (perfil.html), permitimos cambiar la foto
  if (inputFoto) {
    inputFoto.addEventListener("change", (event) => {
      const file = event.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = function (e) {
          const nuevaFoto = e.target.result;

          // Cambiar en el perfil (si existe)
          if (fotoPerfil) fotoPerfil.src = nuevaFoto;

          // Cambiar en el menú de usuario
          if (fotoUsuario) fotoUsuario.src = nuevaFoto;

          // Guardar en localStorage para todas las páginas
          localStorage.setItem("fotoPerfil", nuevaFoto);
        };
        reader.readAsDataURL(file);
      }
    });
  }

  // 🔹 Cargar la foto guardada en cualquier página
  const fotoGuardada = localStorage.getItem("fotoPerfil");
  if (fotoGuardada) {
    if (fotoPerfil) fotoPerfil.src = fotoGuardada; // perfil grande
    if (fotoUsuario) fotoUsuario.src = fotoGuardada; // menú usuario
  }
})

