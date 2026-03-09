// ===== Mobile Menu Toggle =====
const menuToggle = document.getElementById("menu-toggle");
const navMenu = document.getElementById("nav-menu");
if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", () =>
    navMenu.classList.toggle("active")
  );
}

// ===== Stationery Slides Rotation =====
let currentSubSlide = 0;
const subSlides = document.querySelectorAll(".sub-slide");
if (subSlides.length > 0) {
  setInterval(() => {
    subSlides[currentSubSlide].classList.remove("active");
    currentSubSlide = (currentSubSlide + 1) % subSlides.length;
    subSlides[currentSubSlide].classList.add("active");
  }, 5000);
}
// ===== SLIDESHOW LOGIC =====
let slideIndex = 0;
const slides = document.querySelectorAll('.sub-slide');

function showSlides() {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
  });
  slideIndex++;
  if (slideIndex > slides.length) { slideIndex = 1; }
  slides[slideIndex - 1].classList.add('active');
  setTimeout(showSlides, 4000); // change every 4 seconds
}

if (slides.length > 0) {
  showSlides();
}
