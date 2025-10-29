const slides = document.querySelectorAll('.slide');
const prevButton = document.querySelector('.prev');
const nextButton = document.querySelector('.next');
const dotsContainer = document.querySelector('.dots');
const slider = document.querySelector('.slider');

let index = 0;
let slideInterval;

// Create dots dynamically
slides.forEach((_, i) => {
  const dot = document.createElement('span');
  dot.addEventListener('click', () => showSlide(i));
  dotsContainer.appendChild(dot);
});
const dots = document.querySelectorAll('.dots span');

function showSlide(i) {
  index = (i + slides.length) % slides.length;
  slides.forEach(slide => slide.classList.remove('active'));
  slides[index].classList.add('active');
  updateDots();
}

function updateDots() {
  dots.forEach(dot => dot.classList.remove('active'));
  dots[index].classList.add('active');
}

// Navigation
prevButton.addEventListener('click', () => showSlide(index - 1));
nextButton.addEventListener('click', () => showSlide(index + 1));

// Auto-play
function startAutoSlide() {
  slideInterval = setInterval(() => showSlide(index + 1), 4000);
}
function stopAutoSlide() {
  clearInterval(slideInterval);
}

// Pause on hover
slider.addEventListener('mouseenter', stopAutoSlide);
slider.addEventListener('mouseleave', startAutoSlide);

// Initialize
showSlide(0);
startAutoSlide();
