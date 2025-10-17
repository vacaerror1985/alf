// =============== MENÚ USUARIO DESPLEGABLE =====================
const userMenu = document.querySelector('.user-menu');
const avatar = document.querySelector('.user-avatar');

if (avatar) {
  avatar.addEventListener('click', () => {
    userMenu.classList.toggle('active');
  });
}

document.addEventListener('click', (e) => {
  if (!userMenu.contains(e.target) && !avatar.contains(e.target)) {
    userMenu.classList.remove('active');
  }
});

// =================== POPUP PARTICIPAR =========================
function abrirPopup() {
  const popup = document.getElementById("popup");
  if (popup) popup.style.display = "flex";
}

function cerrarPopup() {
  const popup = document.getElementById("popup");
  if (popup) popup.style.display = "none";
}

// =================== SLIDER / CARRUSEL =========================
document.addEventListener("DOMContentLoaded", () => {
  const slider = document.getElementById("card-slider");
  if (!slider) return console.warn("❌ No se encontró #card-slider");

  const cards = Array.from(slider.querySelectorAll(".card"));
  const dotsContainer = document.getElementById("carousel-dots");
  const btnLeft = document.querySelector(".slider-btn.left");
  const btnRight = document.querySelector(".slider-btn.right");
  const container = slider.parentElement || slider;

  if (!cards.length) return console.warn("❌ No hay tarjetas (.card) dentro del slider");

  // ===== Variables =====
  const cardsPerView = 3; // Mostrar siempre 3 tarjetas por movimiento
  const totalGroups = Math.ceil(cards.length / cardsPerView);
  let currentIndex = 0;
  let autoSlideInterval = null;
  let userIsInteracting = false;
  let userInteractionTimeout = null;
  let resizeTimeout = null;

  // ===== Función para obtener ancho total de una tarjeta (incluye márgenes) =====
  function getCardFullWidth(el) {
    const style = getComputedStyle(el);
    const width = el.getBoundingClientRect().width;
    const marginLeft = parseFloat(style.marginLeft) || 0;
    const marginRight = parseFloat(style.marginRight) || 0;
    return width + marginLeft + marginRight;
  }

  let cardFullWidth = getCardFullWidth(cards[0]);

  // ===== Crear botones (dots) =====
  function createDots() {
    if (!dotsContainer) return;
    dotsContainer.innerHTML = "";
    for (let i = 0; i < totalGroups; i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.addEventListener("click", () => scrollToIndex(i));
      dotsContainer.appendChild(dot);
    }
    updateDots();
  }

  // ===== Actualizar estilo dots =====
  function updateDots() {
    if (!dotsContainer) return;
    const dots = Array.from(dotsContainer.querySelectorAll("button"));
    dots.forEach((dot, i) => dot.classList.toggle("active", i === currentIndex));
  }

  // ===== Función para desplazar el slider =====
  function smoothScroll() {
    const targetPosition = cardFullWidth * cardsPerView * currentIndex;
    slider.scrollTo({ left: targetPosition, behavior: "smooth" });
    updateDots();
  }

  // ===== Función para mover slider (dirección 1 o -1) =====
  function scrollSlider(direction) {
    pauseAuto();
    userIsInteracting = true;

    currentIndex += direction;

    if (currentIndex >= totalGroups) currentIndex = 0;
    if (currentIndex < 0) currentIndex = totalGroups - 1;

    smoothScroll();

    clearTimeout(userInteractionTimeout);
    userInteractionTimeout = setTimeout(() => {
      userIsInteracting = false;
      resetAutoSlide();
    }, 5000);
  }

  // ===== Ir a un índice específico =====
  function scrollToIndex(index) {
    pauseAuto();
    userIsInteracting = true;

    currentIndex = index;
    smoothScroll();

    clearTimeout(userInteractionTimeout);
    userInteractionTimeout = setTimeout(() => {
      userIsInteracting = false;
      resetAutoSlide();
    }, 5000);
  }

  // ===== Auto desplazamiento =====
  function autoSlide() {
    if (userIsInteracting) return;
    scrollSlider(1);
  }

  function resetAutoSlide() {
    clearInterval(autoSlideInterval);
    autoSlideInterval = setInterval(autoSlide, 4000);
  }

  function pauseAuto() {
    clearInterval(autoSlideInterval);
  }

  // ===== Event listeners =====
  if (btnLeft) btnLeft.addEventListener("click", () => scrollSlider(-1));
  if (btnRight) btnRight.addEventListener("click", () => scrollSlider(1));

  container.addEventListener("mouseenter", pauseAuto);
  container.addEventListener("mouseleave", () => {
    if (!userIsInteracting) resetAutoSlide();
  });

  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      cardFullWidth = getCardFullWidth(cards[0]);
      smoothScroll();
    }, 200);
  });

  // ===== Inicializar =====
  createDots();
  smoothScroll();
  resetAutoSlide();
});



