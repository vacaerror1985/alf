// Menú desplegable usuario
const userMenu = document.querySelector('.user-menu');
const avatar = document.querySelector('.user-avatar');

if (avatar) {
  avatar.addEventListener('click', () => {
    userMenu.classList.toggle('active');
  });
}

// Cerrar el menú al hacer clic afuera
document.addEventListener('click', (e) => {
  if (!userMenu.contains(e.target)) {
    userMenu.classList.remove('active');
  }
});


