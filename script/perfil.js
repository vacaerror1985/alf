// ----------------- MENÚ USUARIO -----------------
const userMenu = document.querySelector('.user-menu');
const avatar = document.querySelector('.user-avatar');

if (avatar) {
  avatar.addEventListener('click', () => {
    userMenu.classList.toggle('active');
  });
}

document.addEventListener('click', (e) => {
  if (userMenu && !userMenu.contains(e.target) && e.target !== avatar) {
    userMenu.classList.remove('active');
  }
});

// ----------------- PERFIL -----------------
const btnContinuar = document.getElementById('btnContinuar');
const modal = document.getElementById('modalConfirmacion');
const listaCambios = document.getElementById('listaCambios');
const btnConfirmar = document.getElementById('btnConfirmar');
const btnCancelar = document.getElementById('btnCancelar');

const inputs = document.querySelectorAll('.columna-derecha input');
const valoresIniciales = {};

// Guardar valores iniciales al cargar
document.addEventListener("DOMContentLoaded", () => {
  // Foto
  const inputFoto = document.getElementById("inputFoto");
  const fotoPerfil = document.getElementById("fotoPerfil");
  const fotoUsuario = document.getElementById("fotoUsuario");

  // Recuperar datos guardados
  inputs.forEach(input => {
    const key = input.placeholder.toLowerCase(); 
    const valorGuardado = localStorage.getItem(key);
    if (valorGuardado) {
      input.value = valorGuardado;
    }
    valoresIniciales[input.placeholder] = input.value.trim();
  });

  // Recuperar foto
  const fotoGuardada = localStorage.getItem("fotoPerfil");
  if (fotoGuardada) {
    fotoPerfil.src = fotoGuardada;
    if (fotoUsuario) fotoUsuario.src = fotoGuardada;
  }

  // Escuchar cambio de foto
  inputFoto.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = function (e) {
        const nuevaFoto = e.target.result;
        fotoPerfil.src = nuevaFoto;
        if (fotoUsuario) fotoUsuario.src = nuevaFoto;
        localStorage.setItem("fotoPerfil", nuevaFoto);
      };
      reader.readAsDataURL(file);
    }
  });
});

// ----------------- GUARDAR CAMBIOS -----------------
btnContinuar.addEventListener('click', () => {
  const cambios = [];
  listaCambios.innerHTML = '';

  inputs.forEach(input => {
    const valorActual = input.value.trim();
    const valorInicial = valoresIniciales[input.placeholder];

    if (valorActual !== valorInicial) {
      cambios.push(`${input.placeholder}: "${valorInicial || '[vacío]'}" → "${valorActual || '[vacío]'}"`);
      input.classList.add('input-modificado');
    } else {
      input.classList.remove('input-modificado');
    }
  });

  if (cambios.length === 0) {
    alert('No hay cambios para guardar.');
    return;
  }

  cambios.forEach(cambio => {
    const li = document.createElement('li');
    li.textContent = cambio;
    listaCambios.appendChild(li);
  });

  modal.style.display = 'flex';
});

btnConfirmar.addEventListener('click', () => {
  inputs.forEach(input => {
    const key = input.placeholder.toLowerCase(); 
    const valor = input.value.trim();
    localStorage.setItem(key, valor);
    valoresIniciales[input.placeholder] = valor;
    input.classList.remove('input-modificado');
  });

  alert('Cambios guardados correctamente.');
  modal.style.display = 'none';
});

btnCancelar.addEventListener('click', () => {
  modal.style.display = 'none';
});

window.addEventListener('click', e => {
  if (e.target === modal) {
    modal.style.display = 'none';
  }
});

// ----------------- CERRAR SESIÓN -----------------
document.addEventListener("DOMContentLoaded", () => {
  const btnCerrarSesion = document.getElementById("btnCerrarSesion");
  const cerrarSesionMenu = document.getElementById("cerrarSesionMenu");

  function cerrarSesion() {
    // Elimina la sesión activa (pero conserva los datos guardados en localStorage)
    sessionStorage.removeItem("sesionActiva");

    // Redirige al inicio de sesión
    window.location.href = "./inicioSesion.html";
  }

  if (btnCerrarSesion) {
    btnCerrarSesion.addEventListener("click", cerrarSesion);
  }

  if (cerrarSesionMenu) {
    cerrarSesionMenu.addEventListener("click", cerrarSesion);
  }
});


document.addEventListener("DOMContentLoaded", () => {
  const inputNombre = document.getElementById("nombre");
  const inputEmail = document.getElementById("email");
  const inputInstitucion = document.getElementById("institucion");
  const inputContrasena = document.getElementById("contrasena");

  // Cargar datos desde localStorage
  inputNombre.value = localStorage.getItem("nombre") || "";
  inputEmail.value = localStorage.getItem("email") || "";
  inputInstitucion.value = localStorage.getItem("institucion") || "";
  inputContrasena.value = localStorage.getItem("contrasena") || "";

  // Guardar solo institución y contraseña
  btnContinuar.addEventListener('click', () => {
    const institucionNueva = inputInstitucion.value.trim();
    const contrasenaNueva = inputContrasena.value.trim();

    // Validar por ejemplo que no estén vacíos
    if (!institucionNueva) {
      alert("La institución no puede estar vacía.");
      return;
    }
    if (!contrasenaNueva) {
      alert("La contraseña no puede estar vacía.");
      return;
    }

    const institucionAnterior = localStorage.getItem("institucion") || "";
    const contrasenaAnterior = localStorage.getItem("contrasena") || "";

    if (institucionNueva === institucionAnterior && contrasenaNueva === contrasenaAnterior) {
      alert("No hay cambios para guardar.");
      return;
    }

    // Mostrar modal con resumen de cambios
    listaCambios.innerHTML = "";
    if (institucionNueva !== institucionAnterior) {
      const li = document.createElement("li");
      li.textContent = `Institución: "${institucionAnterior || '[vacío]'}" → "${institucionNueva}"`;
      listaCambios.appendChild(li);
    }
    if (contrasenaNueva !== contrasenaAnterior) {
      const li = document.createElement("li");
      li.textContent = `Contraseña: "${contrasenaAnterior ? '********' : '[vacío]'}" → "${contrasenaNueva ? '********' : '[vacío]'}"`;
      listaCambios.appendChild(li);
    }

    modal.style.display = "flex";
  });

  // Confirmar cambios
  btnConfirmar.addEventListener("click", () => {
    localStorage.setItem("institucion", inputInstitucion.value.trim());
    localStorage.setItem("contrasena", inputContrasena.value.trim());
    alert("Cambios guardados correctamente.");
    modal.style.display = "none";
  });

  btnCancelar.addEventListener("click", () => {
    modal.style.display = "none";
  });
});

