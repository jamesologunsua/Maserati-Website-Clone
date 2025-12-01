const navbarToggle = document.getElementById('navbarToggle');
const mobileMenu = document.querySelector('.mobile-menu');

navbarToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('active');
});

const header = document.getElementById('main-header');

let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  //Add background blur after passing first section
  if (window.scrollY > window.innerHeight * 0.1) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }

  //Detect scroll direction
  if (window.scrollY > lastScrollY) {
    //Scrolling up -> hide header
    header.classList.add('hide');
    header.classList.remove('show');
    
  } else {
    //Scrolling down -> show header
    header.classList.add('show');
    header.classList.remove('hide');
  }

  lastScrollY = window.scrollY;
})








const gallery = document.querySelector(".gallery");
const originals = Array.from(document.querySelectorAll(".gallery-item"));
const btnPrev = document.querySelector(".gallery-arrow-left");
const btnNext = document.querySelector(".gallery-arrow-right");

const loopCount = 100;
const slideWidth = window.innerWidth * 0.90; // 80vw
const previewWidth = window.innerWidth * 0.10; // 10vw

// Build infinite track
for (let i = 0; i < loopCount; i++) {
    originals.forEach(item => gallery.appendChild(item.cloneNode(true)));
}

let items = Array.from(document.querySelectorAll(".gallery-item"));
let currentIndex = originals.length * 2;

// -------- Correct centering formula --------
function getTargetScroll(index) {
    return (
        index * (slideWidth + previewWidth * 2) - (window.innerWidth / 2 - slideWidth / 2)
    );
}

// -------- Perfect easing: fast → slow --------
function easeFastSlow(t) {
    return t === 1 ? 1 : 1 - Math.pow(2, -12 * t); 
}

// -------- Smooth scroll --------
function animateScroll(target) {
    const start = gallery.scrollLeft;
    const distance = target - start;
    const duration = 3000; // longer + smoother
    let startTime = null;

    function step(time) {
        if (!startTime) startTime = time;

        const progress = Math.min((time - startTime) / duration, 1);
        const eased = easeFastSlow(progress);

        gallery.scrollLeft = start + distance * eased;

        if (progress < 1) requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}

// -------- Center slide --------
function goToSlide(i) {
    currentIndex = i;
    items.forEach(item => item.classList.remove("active"));
    items[i].classList.add("active");

    animateScroll(getTargetScroll(i));
}

// Buttons
btnNext.addEventListener("click", () => goToSlide(currentIndex + 1));
btnPrev.addEventListener("click", () => goToSlide(currentIndex - 1));

// Initial center
window.addEventListener("load", () => {
    gallery.scrollLeft = getTargetScroll(currentIndex);
    goToSlide(currentIndex);
});
