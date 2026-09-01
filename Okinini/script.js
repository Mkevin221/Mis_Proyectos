javascript
/* =========================
   MENÚ MÓVIL
========================= */

const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("active");

    hamburger.setAttribute("aria-expanded", isOpen);

});


/* Cerrar menú al seleccionar un enlace */

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        hamburger.setAttribute("aria-expanded", "false");

    });

});


/* =========================
   SLIDER
========================= */

const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

let currentSlide = 0;


/* Mostrar slide */

function showSlide(index) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    dots.forEach(dot => {
        dot.classList.remove("active");
    });

    slides[index].classList.add("active");
    dots[index].classList.add("active");

    currentSlide = index;
}


/* Cambio automático */

function nextSlide() {

    currentSlide++;

    if (currentSlide >= slides.length) {
        currentSlide = 0;
    }

    showSlide(currentSlide);
}


/* Cada 5 segundos */

setInterval(nextSlide, 5000);


/* =========================
   BOTONES DEL SLIDER
========================= */

dots.forEach((dot, index) => {

    dot.addEventListener("click", () => {
        showSlide(index);
    });

});


/* =========================
   SCROLL NAVBAR
========================= */

window.addEventListener("scroll", () => {

    const header = document.querySelector(".header");

    if (window.scrollY > 50) {
        header.style.boxShadow = "0 5px 25px rgba(0,0,0,0.08)";
    } else {
        header.style.boxShadow = "none";
    }

});
